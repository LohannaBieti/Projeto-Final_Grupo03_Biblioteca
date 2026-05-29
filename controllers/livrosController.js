const livrosService = require('../services/livrosService');

const listarLivros = (req, res) => {
  res.json(livrosService.listarLivros());
};

const cadastrarLivro = async (req, res) => {
  const livro = await livrosService.cadastrarLivro(req.body.isbn);
  res.status(201).json(livro);
};

const buscarLivroISBN = (req, res) => {
  const livro = livrosService.buscarLivroISBN(req.params.isbn);

  if (!livro) {
    return res.status(404).json({ mensagem: 'Livro não encontrado' });
  }

  res.json(livro);
};

module.exports = {
  listarLivros,
  cadastrarLivro,
  buscarLivroISBN
};