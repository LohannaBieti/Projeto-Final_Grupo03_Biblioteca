const express = require('express');

const livrosRoutes = require('./routes/livrosRoutes');
const emprestimosRoutes = require('./routes/emprestimosRoutes');

const app = express();

app.use(express.json());

app.use('/livros', livrosRoutes);
app.use('/emprestimos', emprestimosRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});