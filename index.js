const express = require('express');
const path = require('path');
const http = require('http');
require('dotenv').config();
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
app.use(express.static(path.resolve('./public')))
const PORT = process.env.PORT || 9000;

const io = new Server(server);

io.on('connection', (socket) => {
    socket.on('message', (message) => {
        io.emit("message", message)
    })
})

app.get('/', (req, res) => {
    return res.sendFile('/public/index.html');
})

server.listen(PORT, () => console.log(`Server listen on PORT ${PORT}`))