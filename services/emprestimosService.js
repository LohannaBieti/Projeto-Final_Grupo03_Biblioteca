const { livros, emprestimos } = require('../data/banco');

const calcularMulta = (dias) => {
  let multa = 0;

  if (dias >= 1 && dias <= 3) {
    multa = dias * 1;
  } else if (dias >= 4 && dias <= 7) {
    multa = dias * 2;
  } else if (dias > 7) {
    multa = dias * 3;
  }

  if (multa > 30) {
    multa = 30;
  }

  return multa;
};

const realizarEmprestimo = ({ livroId, usuario }) => {
  const livro = livros.find(l => l.id == livroId);

  if (!livro || !livro.disponivel) {
    throw new Error('Livro indisponível');
  }

  livro.disponivel = false;

  const emprestimo = {
    id: emprestimos.length + 1,
    livroId,
    usuario,
    dataEmprestimo: new Date(),
    devolvido: false
  };

  emprestimos.push(emprestimo);

  return emprestimo;
};

const devolverLivro = (id) => {
  const emprestimo = emprestimos.find(
    e => e.id == id && !e.devolvido
  );

  if (!emprestimo) {
    throw new Error('Empréstimo não encontrado');
  }

  emprestimo.devolvido = true;

  const livro = livros.find(
    l => l.id == emprestimo.livroId
  );

  livro.disponivel = true;

  const diasAtraso = 5;
  const multa = calcularMulta(diasAtraso);

  return {
    status: 'aceito',
    mensagem: `Multa de R$${multa} registrada`
  };
};

const listarAtrasados = () => {
  return emprestimos.filter(e => !e.devolvido);
};

module.exports = {
  calcularMulta,
  realizarEmprestimo,
  devolverLivro,
  listarAtrasados
};