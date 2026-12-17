const produtos = [
  { nome: 'X-Salada', preco: 22, cat: 'lanche', foto: 'x-salada.jpg' },
  { nome: 'X-Bacon', preco: 26, cat: 'lanche', foto: 'x-bacon.jpg' },
  { nome: 'Batata frita', preco: 15, cat: 'porcao', foto: 'batata-frita.jpg' },
  { nome: 'Refrigerante lata', preco: 6, cat: 'bebida', foto: 'refrigerante.jpg' },
];
const quantidades = produtos.map(() => 0);

// APIs gratuitas (chave de teste "1"): TheMealDB para comidas, TheCocktailDB para bebidas.
// Elas não informam preço: defina aqui o preço de cada fonte.
const MEAL = 'https://www.themealdb.com/api/json/v1/1';
const DRINK = 'https://www.thecocktaildb.com/api/json/v1/1';
const fontes = [
  { url: `${MEAL}/search.php?s=burger`, cat: 'lanche', preco: 28 },
  { url: `${MEAL}/search.php?s=sandwich`, cat: 'lanche', preco: 24 },
  { url: `${MEAL}/search.php?s=fries`, cat: 'porcao', preco: 18 },
  { url: `${DRINK}/filter.php?a=Non_Alcoholic`, cat: 'bebida', preco: 12 },
];
const LIMITE = 4; // máximo de itens por fonte
const $ = (s) => document.querySelector(s);
const moeda = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const total = () => produtos.reduce((soma, p, i) => soma + p.preco * quantidades[i], 0);

const limpar = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const cartao = (p, i) => `
  <article class="card" data-cat="${p.cat}">
    <img src="${limpar(p.foto.startsWith('https://') ? p.foto : `img/${p.foto}`)}" alt="${limpar(p.nome)}" loading="lazy">
    <div class="info">
      <h3>${limpar(p.nome)}</h3>
      <span class="preco">${moeda(p.preco)}</span>
      <button class="botao" data-id="${i}">Adicionar</button>
    </div>
  </article>
`;

function filtrar() {
  const { cat } = $('.filtro.ativo').dataset;
  document.querySelectorAll('.card').forEach((card) => {
    card.hidden = cat !== 'todos' && card.dataset.cat !== cat;
  });
}

async function carregarDaApi() {
  $('#status-api').textContent = 'Carregando mais itens...';
  const respostas = await Promise.allSettled(fontes.map(async (fonte) => {
    const resposta = await fetch(fonte.url);
    if (!resposta.ok) throw new Error(`Erro ${resposta.status}`);
    const dados = await resposta.json();
    return (dados.meals || dados.drinks || []).slice(0, LIMITE).map((item) => ({
      nome: item.strMeal || item.strDrink,
      foto: item.strMealThumb || item.strDrinkThumb,
      cat: fonte.cat,
      preco: fonte.preco,
    }));
  }));

  respostas.filter((r) => r.status === 'fulfilled').flatMap((r) => r.value).forEach((p) => {
    if (produtos.some((q) => q.nome === p.nome)) return;
    produtos.push(p);
    quantidades.push(0);
    $('#lista').insertAdjacentHTML('beforeend', cartao(p, produtos.length - 1));
  });

  filtrar();
  $('#status-api').textContent = respostas.some((r) => r.status === 'rejected')
    ? 'Alguns itens não carregaram. Atualize a página para tentar de novo.'
    : '';
}

$('#lista').innerHTML = produtos.map(cartao).join('');

// Carrossel: usa os produtos fixos (executa antes de os itens da API chegarem)
const trilho = $('#trilho');
trilho.innerHTML = produtos.map((p, i) => `
  <div class="slide">
    <img src="img/${p.foto}" alt="${limpar(p.nome)}">
    <div class="slide-info">
      <h3>${limpar(p.nome)}</h3>
      <span class="preco">${moeda(p.preco)}</span>
      <button class="botao" data-id="${i}">Adicionar</button>
    </div>
  </div>
`).join('');

const totalSlides = trilho.children.length;
$('#pontos').innerHTML = [...trilho.children]
  .map((_, i) => `<button class="ponto" data-slide="${i}" aria-label="Ir para o destaque ${i + 1}"></button>`)
  .join('');

const slideAtual = () => Math.round(trilho.scrollLeft / trilho.clientWidth);
const irPara = (n) => trilho.scrollTo({ left: ((n + totalSlides) % totalSlides) * trilho.clientWidth });
const marcarPonto = () => document.querySelectorAll('.ponto')
  .forEach((ponto, i) => ponto.classList.toggle('ativo', i === slideAtual()));

trilho.style.scrollBehavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
trilho.addEventListener('scroll', marcarPonto);
$('#anterior').addEventListener('click', () => irPara(slideAtual() - 1));
$('#proximo').addEventListener('click', () => irPara(slideAtual() + 1));
$('#pontos').addEventListener('click', (e) => {
  const { slide } = e.target.dataset;
  if (slide !== undefined) irPara(Number(slide));
});

// Troca automática a cada 5s; pausa com o mouse ou o foco no carrossel
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  setInterval(() => {
    if (!$('.carrossel').matches(':hover, :focus-within')) irPara(slideAtual() + 1);
  }, 5000);
}
marcarPonto();

function atualizar() {
  $('#itens').innerHTML = produtos.map((p, i) => quantidades[i] ? `
    <li>
      <span>${limpar(p.nome)}</span>
      <button data-id="${i}" data-passo="-1" aria-label="Remover um ${limpar(p.nome)}">−</button>
      <span>${quantidades[i]}</span>
      <button data-id="${i}" data-passo="1" aria-label="Adicionar um ${limpar(p.nome)}">+</button>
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

function adicionar(e) {
  const { id } = e.target.dataset;
  if (id === undefined) return;
  quantidades[id]++;
  atualizar();
  avisar(`${produtos[id].nome} adicionado`);
}
$('#lista').addEventListener('click', adicionar);
trilho.addEventListener('click', adicionar);

$('#itens').addEventListener('click', (e) => {
  const { id, passo } = e.target.dataset;
  if (id === undefined) return;
  quantidades[id] += Number(passo);
  atualizar();
});

document.querySelectorAll('.filtro').forEach((botao) => {
  botao.addEventListener('click', () => {
    document.querySelectorAll('.filtro').forEach((b) => b.classList.toggle('ativo', b === botao));
    filtrar();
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
carregarDaApi();
