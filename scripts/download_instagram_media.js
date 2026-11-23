const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

const VIDEOS_DIR = path.join(__dirname, '..', 'public', 'instagram-media', 'videos');
const THUMBS_DIR = path.join(__dirname, '..', 'public', 'instagram-media', 'thumbnails');
const CATALOG_PATH = path.join(__dirname, '..', 'public', 'instagram-media', 'catalog.json');

fs.mkdirSync(VIDEOS_DIR, { recursive: true });
fs.mkdirSync(THUMBS_DIR, { recursive: true });

function downloadFile(url, destPath) {
  return new Promise((resolve, reject) => {
    if (!url) return resolve(null);
    const client = url.startsWith('https') ? https : http;
    const file = fs.createWriteStream(destPath);

    client.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        file.close();
        if (fs.existsSync(destPath)) fs.unlinkSync(destPath);
        return downloadFile(res.headers.location, destPath).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        file.close();
        if (fs.existsSync(destPath)) fs.unlinkSync(destPath);
        return reject(new Error(`HTTP ${res.statusCode} for ${url}`));
      }
      res.pipe(file);
      file.on('finish', () => {
        file.close(() => {
          resolve(fs.statSync(destPath).size);
        });
      });
    }).on('error', (err) => {
      file.close();
      if (fs.existsSync(destPath)) fs.unlinkSync(destPath);
      reject(err);
    });
  });
}

function cleanFilename(str) {
  return str.replace(/[^a-zA-Z0-9_-]/g, '_');
}

async function main() {
  const allMedia = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'all_instagram_media.json'), 'utf8'));
  console.log(`Loaded ${allMedia.length} total items from all_instagram_media.json`);

  const catalog = [];
  let videoSuccessCount = 0;
  let thumbSuccessCount = 0;

  for (let i = 0; i < allMedia.length; i++) {
    const item = allMedia[i];
    const isVideo = item.media_type === 'VIDEO' && item.media?.url && item.media.url.includes('.mp4');
    
    // Extract shortcode from share_url (e.g. /reel/De12uhtITuv/)
    const match = (item.share_url || '').match(/\/(?:reel|p)\/([^\/]+)/);
    const shortcode = match ? match[1] : item.id;
    const dateStr = cleanFilename(item.date || `item_${i+1}`);

    const baseName = `instagram_${dateStr}_${shortcode}`;
    const videoFileName = `${baseName}.mp4`;
    const thumbFileName = `${baseName}.jpg`;

    const videoFilePath = path.join(VIDEOS_DIR, videoFileName);
    const thumbFilePath = path.join(THUMBS_DIR, thumbFileName);

    let videoSize = 0;
    let thumbSize = 0;

    // Download video if present
    if (isVideo) {
      if (fs.existsSync(videoFilePath) && fs.statSync(videoFilePath).size > 1000) {
        videoSize = fs.statSync(videoFilePath).size;
        console.log(`[${i+1}/${allMedia.length}] Video already exists: ${videoFileName} (${(videoSize / (1024*1024)).toFixed(2)} MB)`);
      } else {
        try {
          process.stdout.write(`[${i+1}/${allMedia.length}] Downloading video ${videoFileName}... `);
          videoSize = await downloadFile(item.media.url, videoFilePath);
          console.log(`Done! (${(videoSize / (1024*1024)).toFixed(2)} MB)`);
          videoSuccessCount++;
        } catch (err) {
          console.log(`FAILED: ${err.message}`);
        }
      }
    }

    // Download thumbnail if present
    const thumbUrl = item.media?.thumbnail || (item.media?.url && !item.media.url.includes('.mp4') ? item.media.url : null);
    if (thumbUrl) {
      if (fs.existsSync(thumbFilePath) && fs.statSync(thumbFilePath).size > 500) {
        thumbSize = fs.statSync(thumbFilePath).size;
      } else {
        try {
          thumbSize = await downloadFile(thumbUrl, thumbFilePath);
          thumbSuccessCount++;
        } catch (err) {
          // ignore thumb failure
        }
      }
    }

    // Extract title
    let title = '';
    if (item.media_description) {
      const firstLine = item.media_description.split('\n')[0].replace(/[✨🛌🌸🌈❤]/g, '').trim();
      title = firstLine.slice(0, 80);
    }
    if (!title) {
      title = `Vivid Interiors Project Walkthrough (${item.date || 'Pune'})`;
    }

    catalog.push({
      id: item.id,
      shortcode,
      media_type: item.media_type,
      date: item.date,
      title,
      share_url: item.share_url,
      description: item.media_description || '',
      tags: item.tags || [],
      video_src: isVideo && videoSize > 0 ? `/instagram-media/videos/${videoFileName}` : null,
      thumbnail_src: thumbSize > 0 ? `/instagram-media/thumbnails/${thumbFileName}` : null,
      video_size_bytes: videoSize,
      thumbnail_size_bytes: thumbSize
    });
  }

  // Write catalog manifest
  fs.writeFileSync(CATALOG_PATH, JSON.stringify(catalog, null, 2), 'utf8');

  // Also create a .gitkeep in videos directory
  fs.writeFileSync(path.join(VIDEOS_DIR, '.gitkeep'), '', 'utf8');

  console.log('\n=========================================');
  console.log(`Download Complete!`);
  console.log(`Videos downloaded/verified: ${catalog.filter(c => c.video_src).length}`);
  console.log(`Thumbnails downloaded/verified: ${catalog.filter(c => c.thumbnail_src).length}`);
  console.log(`Catalog saved to: ${CATALOG_PATH}`);
  console.log('=========================================');
}

main().catch(console.error);
