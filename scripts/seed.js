
require('dotenv').config();

const mongoose = require('mongoose');
const Note = require('../src/models/note');

const TAGS = [
  'cloud',
  'docker',
  'nosql',
  'security',
  'devops',
  'java',
  'web'
];

(async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log('Đã kết nối MongoDB Atlas');

    // Xóa dữ liệu mẫu cũ để tránh trùng lặp
    await Note.deleteMany({ owner: 'seed' });

    const docs = Array.from(
      { length: 2000 },
      (_, i) => ({
        title: `Ghi chú mẫu ${i + 1}`,
        content: 'Dữ liệu thử nghiệm',
        tags: [
          TAGS[i % 7],
          TAGS[(i * 3) % 7]
        ],
        owner: 'seed'
      })
    );

    await Note.insertMany(docs);

    console.log(`Đã chèn ${docs.length} ghi chú`);

    await mongoose.disconnect();
  } catch (err) {
    console.error('Lỗi:', err.message);
    process.exit(1);
  }
})();

