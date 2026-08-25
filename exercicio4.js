class Aluno {
  constructor(nome, idade, matricula) {
    this.nome = nome;
    this.idade = idade;
    this.matricula = matricula;
  }

  apresentar() {
    console.log(`O aluno ${this.nome} tem ${this.idade} anos e sua matrícula é ${this.matricula}.`);
  }
}

var alunos = [
  new Aluno("Vinicius", 25, "001"),
  new Aluno("Roberto", 22, "002"),
  new Aluno("Lucas", 30, "003")
];

alunos.forEach(aluno => aluno.apresentar());