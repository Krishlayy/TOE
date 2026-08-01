import { createServer } from 'http';
import { parse } from 'url';
import next from 'next';
import { Server } from 'socket.io';

const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = createServer((req, res) => {
    const parsedUrl = parse(req.url, true);
    handle(req, res, parsedUrl);
  });

  const io = new Server(server, {
    cors: { origin: '*' }
  });

  const players = {};

  io.on('connection', (socket) => {
    console.log('Player connected:', socket.id);
    
    // Assign generic slot
    players[socket.id] = { id: socket.id, ptn: null, name: null, rune: null };

    // Broadcast current players to the new player
    socket.emit('currentPlayers', players);
    
    // Broadcast new player to everyone else
    socket.broadcast.emit('newPlayer', players[socket.id]);

    socket.on('playerAwakened', (data) => {
      if (players[socket.id]) {
        players[socket.id].ptn = data.ptn;
        players[socket.id].name = data.name;
        players[socket.id].rune = data.rune;
        io.emit('playerUpdated', players[socket.id]);
      }
    });

    socket.on('sendSignal', (data) => {
      // data: { targetId, type: 'RESONATE' | 'SEVER' }
      if (players[data.targetId]) {
        io.to(data.targetId).emit('receiveSignal', {
          from: socket.id,
          type: data.type
        });
      }
    });

    socket.on('disconnect', () => {
      console.log('Player disconnected:', socket.id);
      delete players[socket.id];
      io.emit('playerDisconnected', socket.id);
    });
  });

  server.listen(3000, (err) => {
    if (err) throw err;
    console.log('> Ready on http://localhost:3000');
  });
});
