const http = require('http');
const PORT = process.env.PORT || 7860;
http.createServer((req, res) => {
  res.writeHead(200);
  res.end('Bot alive');
}).listen(PORT, () => console.log('HTTP server on', PORT));

// Below this, paste the startBot() code I sent you earlier
