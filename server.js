const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public'));

// Mesajları bellekte tut (Sunucu kapanırsa silinir, ücretsiz planda bu normal)
const messages = [];

io.on('connection', (socket) => {
  console.log('Bir kullanıcı bağlandı');

  socket.on('join', (data) => {
    socket.username = data.username;
    // Hoşgeldin mesajı
    socket.emit('chat message', {
      text: 'Sohbete hoş geldiniz!',
      sender: 'Sistem',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });

    // Eski mesajları yükle
    messages.forEach(msg => {
      socket.emit('chat message', msg);
    });
  });

  socket.on('chat message', (msg) => {
    if (!msg.text) return;

    const fullMsg = {
      text: msg.text,
      sender: socket.username || 'Anonim',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    messages.push(fullMsg);
    io.emit('chat message', fullMsg);
  });

  socket.on('disconnect', () => {
    console.log('Kullanıcı ayrıldı');
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Sunucu çalışıyor: http://localhost:${PORT}`);
});