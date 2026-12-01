const sharp = require('sharp');
const fs = require('fs');

if (!fs.existsSync('./public/icons')) {
  fs.mkdirSync('./public/icons', { recursive: true });
}

async function generateIcons() {
  try {
    const source = 'public/images.jpg';

    // Generate Apple Touch Icon (180x180) for iOS PWA
    await sharp(source)
      .resize(180, 180, { fit: 'cover' })
      .toFile('public/icons/apple-touch-icon.png');
    console.log('✅ Created public/icons/apple-touch-icon.png');

    // Generate standard 192x192 icon
    await sharp(source)
      .resize(192, 192, { fit: 'cover' })
      .toFile('public/icons/icon-192.png');
    console.log('✅ Created public/icons/icon-192.png');

    // Generate standard 512x512 icon
    await sharp(source)
      .resize(512, 512, { fit: 'cover' })
      .toFile('public/icons/icon-512.png');
    console.log('✅ Created public/icons/icon-512.png');

    // Generate maskable 512x512 icon (410px image padded to 512px with #0f7a56 background)
    await sharp(source)
      .resize(410, 410, { fit: 'cover' })
      .extend({
        top: 51,
        bottom: 51,
        left: 51,
        right: 51,
        background: '#0f7a56',
      })
      .toFile('public/icons/icon-maskable-512.png');
    console.log('✅ Created public/icons/icon-maskable-512.png');
  } catch (error) {
    console.error('Error generating icons:', error);
    process.exit(1);
  }
}

generateIcons();