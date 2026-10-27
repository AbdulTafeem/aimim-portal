const sharp = require('sharp');
const fs = require('fs');

// Ensure the icons directory exists
if (!fs.existsSync('./public/icons')) {
  fs.mkdirSync('./public/icons');
}

async function generateIcons() {
  try {
    const source = 'public/images.jpg';

    // Generate standard 192x192 icon
    await sharp(source)
      .resize(192, 192)
      .toFile('public/icons/icon-192.png');
    console.log('✅ Created icon-192.png');

    // Generate standard 512x512 icon
    await sharp(source)
      .resize(512, 512)
      .toFile('public/icons/icon-512.png');
    console.log('✅ Created icon-512.png');

    // Generate maskable 512x512 icon (410px image padded to 512px with #0B4733 background)
    await sharp(source)
      .resize(410, 410, { fit: 'cover' })
      .extend({
        top: 51,
        bottom: 51,
        left: 51,
        right: 51,
        background: '#0B4733'
      })
      .toFile('public/icons/icon-maskable-512.png');
    console.log('✅ Created icon-maskable-512.png');

  } catch (error) {
    console.error('Error generating icons:', error);
  }
}

generateIcons();