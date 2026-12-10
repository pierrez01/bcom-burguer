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
`).join('');g