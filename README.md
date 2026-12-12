
BComBurguer

Site de cardápio digital para a lancheria BComBurguer, onde o cliente navega pelos itens, filtra por categoria, monta o pedido e envia tudo pronto para o WhatsApp.

Sobre o site

A proposta é resolver um pedido rápido sem cadastro, login nem aplicativo extra. A página reúne cabeçalho fixo com contador de itens, banner de destaque, cardápio em grade, resumo do pedido e rodapé com endereço (Rua Exemplo, 123) e horário (terça a domingo, das 18h às 23h).

Funcionalidades

• Cardápio dinâmico: renderiza X-Salada (R$ 22), X-Bacon (R$ 26), Batata frita (R$ 15) e Refrigerante lata (R$ 6) a partir do array produtos.
• Filtro por categoria: alterna entre todos os itens, lanches (lanche), porções (porcao) e bebidas (bebida) usando data-cat e o atributo hidden.
• Carrinho no navegador: adiciona itens, ajusta quantidades com + e −, recalcula o total em BRL com toLocaleString('pt-BR', ...) e atualiza o contador.
• Feedback visual: exibe um aviso temporário (#aviso) por 2 segundos ao adicionar item ou tentar enviar o pedido vazio.
• Envio pelo WhatsApp: monta a mensagem com quantidades, nomes e total, codifica com encodeURIComponent e abre https://wa.me... em nova aba.

Ferramentas e tecnologias usadas


Camada	Ferramenta / recurso	Papel no projeto
Marcação	HTML5	Estrutura semântica (header, nav, section, article, footer) e aria-label
Estilo	CSS3	Variáveis em :root, Grid responsivo, backdrop-filter, @keyframes e prefers-reduced-motion
Interatividade	JavaScript (ES6+)	Estado em memória, delegação de eventos, filtros e integração com WhatsApp
Tipografia	Lilita One e Nunito	Títulos e marca com mais peso visual e corpo de texto legível, com fallback system-ui
Pedido	Link wa.me	Dispensa back-end próprio para receber pedidos


Como o projeto foi construído

1. Estrutura da página: organização em blocos diretos — navegação no topo, chamada principal com imagem de destaque, cardápio, área do pedido e rodapé.
2. Identidade visual: paleta escura (#1b1411 e #2a1f19) com texto claro (#fff5e6) e destaques em mostarda (#ffb000) e tomate (#d93a2b).
3. Dados separados do HTML: os produtos ficam em um array de objetos (nome, preco, cat, foto), o que evita repetir cards na mão.
4. Estado sincronizado: o array quantidades guarda a contagem por índice e a função atualizar() redesenha lista, total e contador a cada clique.
5. Acabamento e acessibilidade: loading="lazy" nos cards, foco visível com :focus-visible, scroll-padding-top para o topo fixo e desativação de animações para quem prefere movimento reduzido.