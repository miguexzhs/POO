class ContaBancaria {
  constructor(titular, saldo, agencia) {
    this.titular = titular;
    this.saldo = saldo;
    this.agencia = agencia;
  }

  consultarSaldo() {
    console.log(`O titular ${this.titular} possui R$ ${this.saldo} de saldo na agência ${this.agencia}.`);
  }
}

var conta1 = new ContaBancaria("Vinicius", 2500.00, "1234");
conta1.consultarSaldo();