const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

const owner = process.env.STUDENT_OWNER || 'Student Name';
const appEnv = process.env.APP_ENV || 'development';

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>TaskFlow Cloud System</title>
      <style>
        body { font-family: Arial, sans-serif; background-color: #ecfdf5; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; }
        .card { background: white; padding: 40px; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.1); text-align: center; }
        .badge { background: #16a34a; color: white; padding: 5px 12px; border-radius: 20px; font-size: 12px; font-weight: bold; }
        h1 { margin: 10px 0; }
        p { color: #555; }
      </style>
    </head>
    <body>
      <div class="card">
        <span class="badge">${appEnv.toUpperCase()}</span>
        <h1>TaskFlow Cloud System</h1>
        <p>Owner: ${owner}</p>
        <p>Version: 2.0.0</p>
        <p>Status: Running on PaaS</p>
      </div>
    </body>
    </html>
  `);
});

app.get('/api/health', (req, res) => {
  res.json({
    service: 'TaskFlow Cloud System',
    version: '2.0.0',
    status: 'Healthy'
  });
});

app.listen(PORT, () => {
  console.log(`TaskFlow Cloud System running on port ${PORT}`);
});