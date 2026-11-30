const express = require('express');
const { connect } = require('./utils/db');

connect();

const server = express();
const PORT = 3000;

// Middleware
server.use(express.json());

// Rutas
const movieRoutes = require('./routes/movie.routes');
server.use('/movies', movieRoutes);

// Arranque del servidor
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
