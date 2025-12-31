const { Server } = require('socket.io')

const setUpSocketServer = (httpServer) => {
  const io = new Server(httpServer, {});

  io.on('connection', (socket) =>{
    console.log(`User connected`);

    socket.on('disconnect', () => {
      console.log(`User disconnected`);
    })
  })
}

module.exports = setUpSocketServer;