const fs = require('fs').promises;
const path = require('path');
const os = require('os');
const { pathToFileURL } = require('url');

async function ensureDir(dir) {
  try {
    await fs.mkdir(dir, { recursive: true });
  } catch (e) {}
}

async function generatePreviews() {
  const projectRoot = path.resolve(__dirname, '..');
  const certDir = path.join(projectRoot, 'public', 'certificates');
  await ensureDir(certDir);

  const files = await fs.readdir(certDir);
  const pdfs = files.filter(f => f.toLowerCase().endsWith('.pdf'));
  if (pdfs.length === 0) {
    console.log('No PDFs found in', certDir);
    return;
  }

  let puppeteer;
  try {
    puppeteer = require('puppeteer');
  } catch (err) {
    console.error('Puppeteer is not installed. Run: npm install puppeteer --save-dev');
    process.exit(1);
  }

  const browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  const page = await browser.newPage();

  // reasonable viewport for screenshots
  const width = 1200;
  const height = 900;
  await page.setViewport({ width, height });

  for (const pdf of pdfs) {
    try {
      const base = pdf.replace(/\.pdf$/i, '');
      const previewName = `${base}-preview.jpg`;
      const previewPath = path.join(certDir, previewName);

      // skip if preview exists
      try {
        await fs.access(previewPath);
        console.log('Preview exists, skipping:', previewName);
        continue;
      } catch (e) {}

      const pdfPath = path.join(certDir, pdf);
      const fileUrl = pathToFileURL(pdfPath).href;

      // create a temporary HTML wrapper that embeds the PDF
      const tmpHtml = `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>html,body{margin:0;padding:0;height:100%;background:#fff;}embed{width:100%;height:100%;}</style>
  </head>
  <body>
    <embed src="${fileUrl}" type="application/pdf"></embed>
  </body>
</html>`;

      const tmpFile = path.join(os.tmpdir(), `${base}-preview.html`);
      await fs.writeFile(tmpFile, tmpHtml, 'utf8');

      const tmpUrl = pathToFileURL(tmpFile).href;
      console.log('Rendering preview for', pdf, '->', previewName);
      await page.goto(tmpUrl, { waitUntil: 'networkidle0', timeout: 60000 }).catch(e => console.warn('goto error (might still work):', e.message));

      // wait a moment for PDF viewer to render
      await page.waitForTimeout(800);

      // screenshot full page (the embed fills the page)
      await page.screenshot({ path: previewPath, type: 'jpeg', quality: 80, fullPage: true });

      // remove temp file
      try { await fs.unlink(tmpFile); } catch (e) {}

      console.log('Saved preview:', previewPath);
      // add to manifest list
      manifest.push({
        title: humanizeName(base),
        pdf: `/certificates/${pdf}`,
        img: `/certificates/${previewName}`,
      });
    } catch (err) {
      console.error('Failed to render preview for', pdf, err.message);
    }
  }

  await browser.close();

  // write manifest
  const manifestPath = path.join(certDir, 'certificates.json');
  try {
    await fs.writeFile(manifestPath, JSON.stringify(manifest, null, 2), 'utf8');
    console.log('Wrote manifest:', manifestPath);
  } catch (e) {
    console.error('Failed to write manifest:', e.message);
  }
  console.log('Done.');
}

function humanizeName(name) {
  // convert filename-like string to Title Case
  const s = name.replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim();
  return s.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

generatePreviews().catch(err => { console.error(err); process.exit(1); });
