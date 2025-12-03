const produtos = [
  { id: 1, nome: "Notebook Dell", preco: 3500, categoria: "eletrônicos", estoque: 5, desconto: 0 },
  { id: 2, nome: "Mouse Logitech", preco: 80, categoria: "eletrônicos", estoque: 15, desconto: 10 },
  { id: 3, nome: "Teclado Mecânico", preco: 350, categoria: "eletrônicos", estoque: 0, desconto: 0 },
  { id: 4, nome: "Cadeira Gamer", preco: 1200, categoria: "móveis", estoque: 8, desconto: 15 },
  { id: 5, nome: "Mesa para Computador", preco: 650, categoria: "móveis", estoque: 3, desconto: 0 },
  { id: 6, nome: "Monitor LG 24\"", preco: 800, categoria: "eletrônicos", estoque: 10, desconto: 5 },
  { id: 7, nome: "Webcam Full HD", preco: 250, categoria: "eletrônicos", estoque: 0, desconto: 0 },
  { id: 8, nome: "Headset Gamer", preco: 180, categoria: "eletrônicos", estoque: 12, desconto: 20 },
  { id: 9, nome: "SSD 480GB", preco: 280, categoria: "eletrônicos", estoque: 20, desconto: 0 },
  { id: 10, nome: "Estante para Livros", preco: 420, categoria: "móveis", estoque: 5, desconto: 10 }
];

const carrinho = {
  itens: [],

  // Adiciona produto ao carrinho
  adicionar(produto, quantidade) {
    if (quantidade <= 0) return;

    // Verifica se o produto já existe no carrinho
    const itemExistente = this.itens.find(i => i.produto.id === produto.id);
    if (itemExistente) {
      itemExistente.quantidade += quantidade;
    } else {
      this.itens.push({ produto, quantidade });
    }
  },

  // Remove produto pelo id
  remover(produtoId) {
    this.itens = this.itens.filter(i => i.produto.id !== produtoId);
  },

  // Calcula valor total (considerando desconto)
  calcularTotal() {
    return this.itens.reduce((total, item) => {
      const precoComDesconto = item.produto.preco * (1 - item.produto.desconto / 100);
      return total + precoComDesconto * item.quantidade;
    }, 0);
  },

  // Lista todos os itens no carrinho
  listarItens() {
    if (this.itens.length === 0) {
      console.log("Carrinho vazio.");
      return;
    }

    console.log("Itens no carrinho:");
    this.itens.forEach((item, i) => {
      const precoComDesconto = item.produto.preco * (1 - item.produto.desconto / 100);
      console.log(
        `${i + 1}. ${item.produto.nome} - Qtd: ${item.quantidade} - Preço unitário: R$ ${item.produto.preco.toFixed(2)} - Desconto: ${item.produto.desconto}% - Total: R$ ${(precoComDesconto * item.quantidade).toFixed(2)}`
      );
    });
  },

  // Limpa o carrinho
  limpar() {
    this.itens = [];
  }
};


console.log("\n=== TESTE DO CARRINHO ===");

// Adiciona produtos
carrinho.adicionar(produtos[0], 1); // Notebook Dell
carrinho.adicionar(produtos[1], 2); // Mouse Logitech
carrinho.adicionar(produtos[7], 3); // Headset Gamer

// Lista itens
carrinho.listarItens();

// Calcula total
console.log(`\nTotal do carrinho: R$ ${carrinho.calcularTotal().toFixed(2)}`);

// Remove um item
carrinho.remover(2); // Remove Mouse Logitech
console.log("\nApós remover Mouse Logitech:");
carrinho.listarItens();
console.log(`Total do carrinho: R$ ${carrinho.calcularTotal().toFixed(2)}`);

// Limpa carrinho
carrinho.limpar();
console.log("\nApós limpar o carrinho:");
carrinho.listarItens();
