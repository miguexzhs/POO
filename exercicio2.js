class Produto {
  constructor(nome, preco, descricao) {
    this.nome = nome;
    this.preco = preco;
    this.descricao = descricao;
  }
   apresentar() {
        console.log(`O produto ${this.nome} custa R$ ${this.preco} e tem a descrição: ${this.descricao}`);
    }
    }
var produto1 = new Produto("Notebook", 3500.00, "Notebook com 16GB de RAM e 512GB de armazenamento");
produto1.apresentar();