class Rekening {
  #saldo;
  constructor() {
    this.#saldo = 0;
  }
  setor(jumlah) {
    // TODO: tambahkan jumlah ke this.#saldo
  }
  tarik(jumlah) {
    // TODO: kurangi this.#saldo jika jumlah <= this.#saldo,
    // jika tidak tampilkan pesan "Saldo tidak cukup"
  }
  getSaldo() {
    return this.#saldo;
  }
}
