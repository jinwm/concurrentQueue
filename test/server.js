const express = require('express');
const app = express();
const port = 5501;

app.get('/', (req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.send({
    code: 200,
    data: 'Hello World!',
    msg: 'success'
  })
})

app.get('/2', (req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.send({
    code: 200,
    data: 'Hello World!',
    msg: 'success'
  })
})

app.listen(port);