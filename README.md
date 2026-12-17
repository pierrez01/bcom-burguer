# 🍔 BComBurguer

Cardápio digital para a lancheria BComBurguer. O cliente navega pelos itens, filtra por categoria, monta o pedido e o envia pronto pelo WhatsApp, sem cadastro, login ou aplicativo próprio.

## Funcionalidades

- **Cardápio em grade** com foto, nome, preço e botão "Adicionar".
- **Itens extras via API**, carregados depois dos itens fixos (TheMealDB e TheCocktailDB).
- **Filtro por categoria:** Tudo, Lanches, Porções e Bebidas.
- **Pedido** com ajuste de quantidades (+ e −), total em reais e contador no topo.
- **Avisos temporários** ao adicionar um item ou tentar enviar um pedido vazio.
- **Envio pelo WhatsApp** com a lista de itens e o total.

## Tecnologias

- HTML5
- CSS3 (variáveis, Grid, Flexbox, animações)
- JavaScript puro (ES6+)
- Google Fonts (Lilita One e Nunito)

Não há back-end, dependências para instalar nem etapa de build.

## Estrutura de pastas

```
.
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── img/
    ├── batata-frita.jpg
    ├── refrigerante.jpg
    ├── x-bacon.jpg
    └── x-salada.jpg
```

## Como executar

1. Clone o repositório e entre na pasta:

   ```bash
   git clone <URL-do-repositorio>
   cd <pasta-do-repositorio>
   ```

2. Inicie um servidor local (exemplo com Python):

   ```bash
   python -m http.server 8000
   ```

3. Acesse `http://localhost:8000`.

A internet é necessária para as fontes, as APIs e o envio pelo WhatsApp.

## Cardápio fixo

| Item | Preço | Categoria |
|---|---|---|
| X-Salada | R$ 22,00 | `lanche` |
| X-Bacon | R$ 26,00 | `lanche` |
| Batata frita | R$ 15,00 | `porcao` |
| Refrigerante lata | R$ 6,00 | `bebida` |

## Itens das APIs

As APIs não informam preço, então cada busca tem um preço fixo definido no código. São exibidos no máximo 4 itens por busca.

| Fonte | Busca | Categoria | Preço |
|---|---|---|---|
| TheMealDB | `burger` | `lanche` | R$ 28,00 |
| TheMealDB | `sandwich` | `lanche` | R$ 24,00 |
| TheMealDB | `fries` | `porcao` | R$ 18,00 |
| TheCocktailDB | bebidas sem álcool | `bebida` | R$ 12,00 |

Itens com nome repetido são ignorados. Se uma busca falhar, os demais itens continuam disponíveis e a página mostra um aviso.

## Como personalizar

| O que mudar | Onde |
|---|---|
| Produtos e preços fixos | array `produtos` em `js/script.js` |
| Buscas e preços das APIs | array `fontes` em `js/script.js` |
| Quantidade de itens por busca | constante `LIMITE` em `js/script.js` |
| Número do WhatsApp | link `wa.me` em `js/script.js` |
| Endereço e horário | `<footer>` em `index.html` |
| Cores | variáveis em `:root` em `css/style.css` |

Para incluir um produto fixo, coloque a foto em `img/` e adicione uma linha ao array:

```js
{ nome: 'X-Tudo', preco: 30, cat: 'lanche', foto: 'x-tudo.jpg' },
```

## Como funciona

- `produtos` guarda os itens e `quantidades` guarda a quantidade de cada um, pelo mesmo índice.
- `cartao()` gera o HTML de cada item e `limpar()` escapa os textos inseridos na página.
- `carregarDaApi()` busca os itens extras com `Promise.allSettled`.
- `atualizar()` redesenha o pedido, o total e o contador.
- `filtrar()` mostra ou esconde os cards conforme a categoria.

## Acessibilidade

- Foco visível na navegação por teclado.
- Rótulos `aria-label` nos botões de quantidade.
- Avisos com `role="status"`.
- Animações desativadas para quem prefere movimento reduzido.

## Antes de publicar

- [ ] Trocar o número de exemplo `5551999999999`.
- [ ] Trocar o endereço de exemplo "Rua Exemplo, 123".
- [ ] Remover os itens das APIs ou confirmar que a lancheria realmente os vende.
- [ ] Conferir os termos de uso das APIs, que usam a chave de teste `1`.
- [ ] Confirmar que há permissão para usar as fotos.

## Créditos

Fotos e nomes dos itens extras: [TheMealDB](https://www.themealdb.com) e [TheCocktailDB](https://www.thecocktaildb.com).
