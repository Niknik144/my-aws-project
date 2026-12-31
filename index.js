const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;
const NAME = 'Nikita';
let visits = 0;

app.get('/', (req, res) => {
  visits++;
  res.send(`
    <html dir="rtl">
      <body style="font-family: sans-serif; text-align: center; margin-top: 60px">
        <h1>שלום, אני ${NAME}</h1>
        <p>האתר שלי רץ על שרת של אמזון</p>
        <p>מספר כניסות: ${visits}</p>
        <p>גרסה: 1</p>
      </body>
    </html>
  `);
});

app.get('/api/info', (req, res) => {
  res.json({ name: NAME, server: 'AWS EC2', visits });
});

app.get('/api/time', (req, res) => {
  const time = new Date().toLocaleString('he-IL', { timeZone: 'Asia/Jerusalem' });
  res.json({ time });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
