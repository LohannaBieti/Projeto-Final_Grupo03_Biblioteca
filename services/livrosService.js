const axios = require('axios');
const { livros } = require('../data/banco');

const listarLivros = () => livros;

const buscarLivroISBN = (isbn) => {
  return livros.find(livro => livro.isbn === isbn);
};

const cadastrarLivro = async (isbn) => {
  const response = await axios.get(
    `https://openlibrary.org/api/books?bibkeys=ISBN:${isbn}&format=json&jscmd=data`
  );

  const dados = response.data[`ISBN:${isbn}`];

  const livro = {
    id: livros.length + 1,
    isbn,
    titulo: dados?.title || 'Título não encontrado',
    autor: dados?.authors?.[0]?.name || 'Autor desconhecido',
    disponivel: true
  };

  livros.push(livro);

  return livro;
};

module.exports = {
  listarLivros,
  buscarLivroISBN,
  cadastrarLivro
};