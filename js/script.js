const produtos = [
  { nome: 'X-Salada', preco: 22, cat: 'lanche', foto: 'x-salada.jpg' },
  { nome: 'X-Bacon', preco: 26, cat: 'lanche', foto: 'x-bacon.jpg' },
  { nome: 'Batata frita', preco: 15, cat: 'porcao', foto: 'batata-frita.jpg' },
  { nome: 'Refrigerante lata', preco: 6, cat: 'bebida', foto: 'refrigerante.jpg' },
];
const quantidades = produtos.map(() => 0);
const $ = (s) => document.querySelector(s);
const moeda = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const total = () => produtos.reduce((soma, p, i) => soma + p.preco * quantidades[i], 0);

$('#lista').innerHTML = produtos.map((p, i) => `
  <article class="card" data-cat="${p.cat}">
    <img src="img/${p.foto}" alt="${p.nome}" loading="lazy">
    <div class="info">
      <h3>${p.nome}</h3>
      <span class="preco">${moeda(p.preco)}</span>
      <button class="botao" data-id="${i}">Adicionar</button>
    </div>
  </article>
`).join('');

function atualizar() {
  $('#itens').innerHTML = produtos.map((p, i) => quantidades[i] ? `
    <li>
      <span>${p.nome}</span>
      <button data-id="${i}" data-passo="-1" aria-label="Remover um ${p.nome}">−</button>
      <span>${quantidades[i]}</span>
      <button data-id="${i}" data-passo="1" aria-label="Adicionar um ${p.nome}">+</button>
    </li>` : '').join('') || '<li>Seu pedido está vazio. Escolha um item no cardápio.</li>';
  $('#total').textContent = `Total: ${moeda(total())}`;
  $('#contador').textContent = quantidades.reduce((a, b) => a + b, 0);
}

let tempo;
function avisar(mensagem) {
  $('#aviso').textContent = mensagem;
  $('#aviso').classList.add('visivel');
  clearTimeout(tempo);
  tempo = setTimeout(() => $('#aviso').classList.remove('visivel'), 2000);
}

$('#lista').addEventListener('click', (e) => {
  const { id } = e.target.dataset;
  if (id === undefined) return;
  quantidades[id]++;
  atualizar();
  avisar(`${produtos[id].nome} adicionado`);
});

$('#itens').addEventListener('click', (e) => {
  const { id, passo } = e.target.dataset;
  if (id === undefined) return;
  quantidades[id] += Number(passo);
  atualizar();
});

document.querySelectorAll('.filtro').forEach((botao) => {
  botao.addEventListener('click', () => {
    document.querySelectorAll('.filtro').forEach((b) => b.classList.toggle('ativo', b === botao));
    document.querySelectorAll('.card').forEach((card) => {
      card.hidden = botao.dataset.cat !== 'todos' && card.dataset.cat !== botao.dataset.cat;
    });
  });
});

$('#enviar').addEventListener('click', () => {
  if (!total()) return avisar('Adicione um item primeiro');
  const linhas = produtos
    .map((p, i) => quantidades[i] ? `${quantidades[i]}x ${p.nome}` : '')
    .filter(Boolean).join('\n');
  const texto = `Olá! Quero pedir:\n${linhas}\nTotal: ${moeda(total())}`;
  window.open(`https://wa.me/5551999999999?text=${encodeURIComponent(texto)}`, '_blank');
});

atualizar();