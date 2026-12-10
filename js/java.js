const produtos = [
  { nome: 'X-Salada', preco: 22 },
  { nome: 'X-Bacon', preco: 26 },
  { nome: 'Batata frita', preco: 15 },
  { nome: 'Refrigerante lata', preco: 6 },
];

const moeda = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

document.querySelector('#lista').innerHTML = produtos.map((p, i) => `
  <article class="card">
    <h3>${p.nome}</h3>
    <p>${moeda(p.preco)}</p>
    <button class="botao" data-id="${i}">Adicionar</button>
  </article>
`).join('');

const carrinho = [];
const total = () => carrinho.reduce((soma, p) => soma + p.preco, 0);

function atualizar() {
  document.querySelector('#itens').innerHTML = carrinho
    .map((p) => `<li>${p.nome}: ${moeda(p.preco)}</li>`).join('');
  document.querySelector('#total').textContent = `Total: ${moeda(total())}`;
}

document.querySelector('#lista').addEventListener('click', (e) => {
  const id = e.target.dataset.id;
  if (id === undefined) return;
  carrinho.push(produtos[id]);
  atualizar();
});

document.querySelector('#enviar').addEventListener('click', () => {
  if (!carrinho.length) return alert('Adicione um item primeiro.');
  const texto = `Olá! Quero pedir: ${carrinho.map((p) => p.nome).join(', ')}. Total: ${moeda(total())}`;
  window.open(`https://wa.me/5551999999999?text=${encodeURIComponent(texto)}`, '_blank');
});