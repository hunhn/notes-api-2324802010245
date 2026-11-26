
const express = require('express');
const os = require('os');
const notesRouter = require('./routes/notes');

const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const mongoose = require('mongoose');
const authRouter = require('./routes/auth');

mongoose.set('sanitizeFilter', true);

const app = express();
app.set('trust proxy', 1);
app.use(helmet());

// Cho phep API nhan du lieu JSON
app.use(express.json({ limit: '100kb' }));

// API Hello Cloud - giu nguyen Bai 1
app.get('/', (req, res) => {
  res.json({
    message: 'Xin chào từ đám mây!',
    host: os.hostname(),
    platform: `${os.type()} ${os.release()}`,
    cpus: os.cpus().length,
    memoryGB: Number(
      (os.totalmem() / 1024 ** 3).toFixed(1)
    ),
    uptimeSec: Math.round(os.uptime()),
    time: new Date().toISOString()
  });
});

// API CRUD ghi chu - Bai 3
app.use('/auth', rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20
}), authRouter);

app.use('/notes', notesRouter);

// Middleware xu ly loi
app.use((err, req, res, next) => {
  console.error(err);

  const clientError =
    ['ValidationError', 'CastError'].includes(err.name) ||
    err.code === 'LIMIT_FILE_SIZE';

  res.status(clientError ? 400 : 500).json({
    error: clientError
      ? err.message
      : 'Lỗi máy chủ nội bộ'
  });
});

// Xuat Express app
module.exports = app;
