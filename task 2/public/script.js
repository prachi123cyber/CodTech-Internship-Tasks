// Initialize Socket.io connection
const socket = io();

const form = document.getElementById('form');
const input = document.getElementById('input');
const messages = document.getElementById('messages');

// When the form is submitted
form.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent page reload
    if (input.value) {
        // Send the message to the server
        socket.emit('chat message', input.value);
        input.value = ''; // Clear the input field
    }
});

// Listen for incoming messages from the server
socket.on('chat message', (data) => {
    const item = document.createElement('li');
    item.textContent = data.text;
    
    // Check if the ID from the server matches this user's socket ID
    if (data.id === socket.id) {
        item.classList.add('sent'); // It's your message
    } else {
        item.classList.add('received'); // It's someone else's message
    }
    
    messages.appendChild(item);
    
    // Auto-scroll to the bottom
    messages.scrollTo(0, messages.scrollHeight);
});