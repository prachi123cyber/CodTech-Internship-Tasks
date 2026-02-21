// server.js
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Serve static files from the 'public' directory
app.use(express.static('public'));

// Listen for incoming Socket.io connections
io.on('connection', (socket) => {
    console.log('A user connected');

    // Listen for 'chat message' events from clients
// Listen for 'chat message' events from clients
    socket.on('chat message', (msg) => {
        // Broadcast an object containing the text AND the sender's socket ID
        io.emit('chat message', { id: socket.id, text: msg });
    });

    // Listen for disconnections
    socket.on('disconnect', () => {
        console.log('A user disconnected');
    });
});

// Start the server on port 3000
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});