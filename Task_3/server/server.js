// server/server.js
require('dotenv').config(); // Loads variables from your .env file
const mongoose = require('mongoose');
const Document = require('./Document');

// Connect to MongoDB Atlas using the URI from the .env file
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB Atlas!"))
  .catch(err => console.error("MongoDB connection error:", err));

// Setup Socket.io on port 3001 and configure CORS for the React frontend
const io = require('socket.io')(3001, {
  cors: {
    origin: 'http://localhost:5173', // Default port for Vite + React
    methods: ['GET', 'POST'],
  },
});

const defaultValue = "";

io.on('connection', socket => {
  socket.on('get-document', async documentId => {
    const document = await findOrCreateDocument(documentId);
    socket.join(documentId); // Join a specific "room" for this document
    socket.emit('load-document', document.data);

    // Listen for text changes and broadcast to others in the same document room
    socket.on('send-changes', delta => {
      socket.broadcast.to(documentId).emit('receive-changes', delta);
    });

    // Save document to MongoDB
    socket.on('save-document', async data => {
      await Document.findByIdAndUpdate(documentId, { data });
    });
  });
});

async function findOrCreateDocument(id) {
  if (id == null) return;
  const document = await Document.findById(id);
  if (document) return document;
  return await Document.create({ _id: id, data: defaultValue });
}