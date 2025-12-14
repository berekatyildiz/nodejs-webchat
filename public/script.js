const socket = io();
let username = '';

// Giriş işlemi
document.getElementById('start-chat').addEventListener('click', () => {
  username = document.getElementById('username').value.trim();
  if (username) {
    document.getElementById('user-selection').style.display = 'none';
    document.getElementById('chat-box').style.display = 'block';
    socket.emit('join', { username });
  } else {
    alert('Lütfen bir isim girin.');
  }
});

// Mesaj gönderme
document.getElementById('message-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('message-input');
  const message = input.value.trim();
  if (message) {
    socket.emit('chat message', {
      text: message,
      sender: username
    });
    input.value = '';
  }
});

// Gelen mesajları ekrana basma
socket.on('chat message', (msg) => {
  const container = document.createElement('div');
  container.classList.add('message');
  if (msg.sender === username) {
    container.classList.add('mine');
  } else if (msg.sender === 'Sistem') {
    container.style.justifyContent = 'center'; // Sistem mesajını ortala
  }

  container.innerHTML = `
    <div class="bubble" ${msg.sender === 'Sistem' ? 'style="background:#eee; color:#666; font-size:12px;"' : ''}>
      ${msg.sender !== 'Sistem' ? `<strong>${msg.sender}</strong>:` : ''} ${msg.text}
      <div class="time">${msg.time}</div>
    </div>
  `;

  const messagesDiv = document.getElementById('messages');
  messagesDiv.appendChild(container);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
});