
require('dotenv').config();

const mongoose = require('mongoose');
const Note = require('../src/models/note');

const pick = (result) =>
  (Array.isArray(result) ? result[0] : result).executionStats;

(async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log('Đã kết nối MongoDB Atlas');

    // Dam bao chi muc tags da duoc tao
    await Note.createIndexes();

    // Cach 1: Quet toan bo collection
    const scan = pick(
      await Note.find({ tags: 'docker' })
        .hint({ $natural: 1 })
        .explain('executionStats')
    );

    // Cach 2: Su dung chi muc tags
    const idx = pick(
      await Note.find({ tags: 'docker' })
        .hint({ tags: 1 })
        .explain('executionStats')
    );

    console.table({
      'Quét toàn bộ': {
        docsExamined: scan.totalDocsExamined,
        returned: scan.nReturned,
        ms: scan.executionTimeMillis
      },
      'Dùng chỉ mục': {
        docsExamined: idx.totalDocsExamined,
        returned: idx.nReturned,
        ms: idx.executionTimeMillis
      }
    });

    const ratio =
      scan.totalDocsExamined / idx.totalDocsExamined;

    console.log(
      `Chỉ mục giúp giảm quét khoảng ${ratio.toFixed(2)} lần`
    );

    await mongoose.disconnect();
  } catch (err) {
    console.error('Lỗi:', err.message);
    process.exit(1);
  }
})();
