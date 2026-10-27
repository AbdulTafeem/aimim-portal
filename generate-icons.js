const sharp = require('sharp');
const fs = require('fs');

if (!fs.existsSync('./public/icons')) {
  fs.mkdirSync('./public/icons');
}

async function generateIcons() {
  try {
    const source = 'public/images.jpg';

    await sharp(source).resize(192, 192).toFile('public/icons/icon-192.png');
    console.log('✅ Created icon-192.png');

    await sharp(source).resize(512, 512).toFile('public/icons/icon-512.png');
    console.log('✅ Created icon-512.png');

    await sharp(source)
      .resize(410, 410, { fit: 'cover' })
      .extend({ top: 51, bottom: 51, left: 51, right: 51, background: '#0B4733' })
      .toFile('public/icons/icon-maskable-512.png');
    console.log('✅ Created icon-maskable-512.png');

  } catch (error) {
    console.error('Error generating icons:', error);
  }
}

generateIcons();