// Демонстрационная логика для отображения состояния
document.getElementById('messageForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const input = document.getElementById('messageInput');
    const message = input.value.trim();
            
    if (message) {
        const messagesDiv = document.getElementById('messages');
        const now = new Date();
        const time = now.getHours() + ':' + (now.getMinutes() < 10 ? '0' : '') + now.getMinutes();
                
        // Убираем состояние "Выберите чат" при первом сообщении
        if (messagesDiv.querySelector('.empty-state')) {
            messagesDiv.innerHTML = '';
        }
                
        const messageElement = document.createElement('div');
        messageElement.className = 'message outgoing';
        messageElement.innerHTML = message + '<div class="message-time">' + time + '</div>';
                
        messagesDiv.appendChild(messageElement);
        messagesDiv.scrollTop = messagesDiv.scrollHeight;
                
        input.value = '';
                
        // Добавляем автоматический ответ
        setTimeout(() => {
            const replyElement = document.createElement('div');
            replyElement.className = 'message incoming';
            replyElement.innerHTML = 'Это автоматический ответ. Ваше сообщение было: "' + message + '"<div class="message-time">' + time + '</div>';
                    
            messagesDiv.appendChild(replyElement);
            messagesDiv.scrollTop = messagesDiv.scrollHeight;
        }, 1000);
    }
});
      
        

// Включение поля ввода при выборе чата
document.querySelector('#chatList').addEventListener('click', function(e) {
    if (e.target.closest('.chat-item')) {
        // Активируем поле ввода
        document.getElementById('messageInput').disabled = false;
        document.querySelector('#messageForm button').disabled = false;
                
        // Убираем состояние "Выберите чат"
        document.querySelector('#messages .empty-state').remove();
    }
});


document.querySelector(".search-box input").addEventListener("input", function () {
  const filter = this.value.toLowerCase();
  const chats = document.querySelectorAll("#chatList li");

  chats.forEach(chat => {
    const text = chat.textContent.toLowerCase();
    chat.style.display = text.includes(filter) ? "block" : "none";
  });
});
