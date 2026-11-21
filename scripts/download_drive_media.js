const fs = require('fs');
const path = require('path');
const https = require('https');

// Helper to fetch Google Drive folder metadata
function fetchFolderData(folderId) {
  return new Promise((resolve, reject) => {
    const url = `https://drive.google.com/drive/folders/${folderId}`;
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        const match = data.match(/window\['_DRIVE_ivd'\]\s*=\s*'([^']+)'/);
        if (!match) return resolve([]);
        const unescaped = match[1].replace(/\\x([0-9A-Fa-f]{2})/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
        try {
          const parsed = JSON.parse(unescaped);
          const items = (parsed[0] || []).map(item => ({
            id: item[0],
            name: item[2],
            mimeType: item[3],
          }));
          resolve(items);
        } catch (e) {
          resolve([]);
        }
      });
    }).on('error', reject);
  });
}

// Download file with redirect handling
function downloadFile(url, destPath) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, (res) => {
      // Follow redirect
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        let redirectUrl = res.headers.location;
        if (redirectUrl.startsWith('/')) {
          redirectUrl = 'https://drive.usercontent.google.com' + redirectUrl;
        }
        return downloadFile(redirectUrl, destPath).then(resolve).catch(reject);
      }

      if (res.statusCode !== 200) {
        return reject(new Error(`Failed with status ${res.statusCode} for ${url}`));
      }

      const fileStream = fs.createWriteStream(destPath);
      res.pipe(fileStream);

      fileStream.on('finish', () => {
        fileStream.close((err) => {
          if (err) return reject(err);
          resolve();
        });
      });

      fileStream.on('error', (err) => {
        fs.unlink(destPath, () => {});
        reject(err);
      });
    });

    req.on('error', (err) => {
      fs.unlink(destPath, () => {});
      reject(err);
    });

    req.setTimeout(60000, () => {
      req.abort();
      fs.unlink(destPath, () => {});
      reject(new Error('Timeout downloading ' + url));
    });
  });
}

// Concurrency queue
async function mapConcurrent(items, concurrency, fn) {
  const results = [];
  let index = 0;

  async function worker() {
    while (index < items.length) {
      const curIndex = index++;
      try {
        const res = await fn(items[curIndex], curIndex);
        results[curIndex] = res;
      } catch (err) {
        console.error(`Error processing item ${curIndex}:`, err.message);
        results[curIndex] = { error: err.message };
      }
    }
  }

  const workers = Array.from({ length: Math.min(concurrency, items.length) }, () => worker());
  await Promise.all(workers);
  return results;
}

async function run() {
  console.log('=== Starting Google Drive Media Ingestion ===\n');

  // Define the folders to scan
  const folderCatalog = [
    { name: 'photos_1st_shoot', id: '16GYaolI64uE--Ks7FUw82AFxzUVkeB3s', targetDir: 'public/drive-media/photos/1st-shoot' },
    { name: 'photos_2nd_shoot', id: '1K-PkCfwZbWNmTZF9h86k1vrcrQ1EYq4D', targetDir: 'public/drive-media/photos/2nd-shoot' },
    { name: 'shoot_raw_photos', id: '1ttjPaDixSd7DUOltry35j4enR66oKyLP', targetDir: 'public/drive-media/photos/shoot-raw-photos' },
    { name: 'raw_video_folder', id: '1n-zEAe96yZfCx45dPx7p2IWmkTiaHA-K', targetDir: 'public/drive-media/raw-video' },
  ];

  const allFilesToDownload = [];

  for (const fc of folderCatalog) {
    console.log(`Scanning metadata for ${fc.name}...`);
    const items = await fetchFolderData(fc.id);
    console.log(`Found ${items.length} items in ${fc.name}`);

    for (const it of items) {
      if (it.mimeType === 'application/vnd.google-apps.folder') continue;

      let subTarget = fc.targetDir;
      let downloadUrl = '';
      let isVideo = it.mimeType.startsWith('video/') || it.name.endsWith('.mp4');

      if (isVideo) {
        subTarget = 'public/drive-media/videos';
        downloadUrl = `https://drive.usercontent.google.com/download?id=${it.id}&export=download&confirm=t`;
      } else {
        if (fc.name === 'raw_video_folder') {
          subTarget = 'public/drive-media/photos/site-raw';
        }
        // Image download URL (full original high res)
        downloadUrl = `https://lh3.googleusercontent.com/d/${it.id}=s0`;
      }

      allFilesToDownload.push({
        id: it.id,
        name: it.name,
        mimeType: it.mimeType,
        isVideo,
        folderGroup: fc.name,
        targetDir: subTarget,
        downloadUrl,
      });
    }
  }

  console.log(`\nTotal files to download: ${allFilesToDownload.length}`);
  const photosCount = allFilesToDownload.filter(f => !f.isVideo).length;
  const videosCount = allFilesToDownload.filter(f => f.isVideo).length;
  console.log(`- Photos: ${photosCount}`);
  console.log(`- Videos: ${videosCount}\n`);

  // Ensure directories exist
  const dirs = [
    'public/drive-media',
    'public/drive-media/photos',
    'public/drive-media/photos/1st-shoot',
    'public/drive-media/photos/2nd-shoot',
    'public/drive-media/photos/shoot-raw-photos',
    'public/drive-media/photos/site-raw',
    'public/drive-media/videos',
  ];
  for (const dir of dirs) {
    fs.mkdirSync(dir, { recursive: true });
  }

  // Download all files with concurrency of 3
  const startTime = Date.now();
  let completed = 0;

  const catalog = [];

  await mapConcurrent(allFilesToDownload, 3, async (item, idx) => {
    const destPath = path.join(item.targetDir, item.name);
    const relWebPath = '/' + path.relative('public', destPath).replace(/\\/g, '/');

    // Skip if already downloaded and size > 0
    if (fs.existsSync(destPath)) {
      const stat = fs.statSync(destPath);
      if (stat.size > 1000) {
        completed++;
        console.log(`[${completed}/${allFilesToDownload.length}] Already exists: ${item.name} (${(stat.size / 1024 / 1024).toFixed(2)} MB)`);
        catalog.push({
          id: item.id,
          name: item.name,
          mimeType: item.mimeType,
          isVideo: item.isVideo,
          folderGroup: item.folderGroup,
          path: relWebPath,
          sizeBytes: stat.size,
          sizeFormatted: (stat.size / 1024 / 1024).toFixed(2) + ' MB'
        });
        return;
      }
    }

    console.log(`[${completed + 1}/${allFilesToDownload.length}] Downloading ${item.name} (${item.folderGroup})...`);
    
    // Download with up to 2 retries
    let success = false;
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        await downloadFile(item.downloadUrl, destPath);
        const stat = fs.statSync(destPath);
        if (stat.size > 0) {
          success = true;
          completed++;
          console.log(`  ✓ Finished ${item.name} (${(stat.size / 1024 / 1024).toFixed(2)} MB)`);
          catalog.push({
            id: item.id,
            name: item.name,
            mimeType: item.mimeType,
            isVideo: item.isVideo,
            folderGroup: item.folderGroup,
            path: relWebPath,
            sizeBytes: stat.size,
            sizeFormatted: (stat.size / 1024 / 1024).toFixed(2) + ' MB'
          });
          break;
        }
      } catch (err) {
        console.warn(`  ⚠️ Attempt ${attempt} failed for ${item.name}: ${err.message}`);
        if (attempt === 3) {
          console.error(`  ❌ Failed to download ${item.name}`);
        } else {
          await new Promise(r => setTimeout(r, 1500));
        }
      }
    }
  });

  const durationSec = ((Date.now() - startTime) / 1000).toFixed(1);
  console.log(`\n=== Download Complete in ${durationSec}s ===`);
  console.log(`Successfully saved ${catalog.length} / ${allFilesToDownload.length} files.`);

  // Write catalog manifest
  fs.writeFileSync('public/drive-media/catalog.json', JSON.stringify(catalog, null, 2));
  console.log('Catalog manifest written to public/drive-media/catalog.json');
}

run().catch(console.error);
