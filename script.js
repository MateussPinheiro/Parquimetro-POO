class Parquimetro {
    constructor(valor) {
        this.valor = valor;
        this.tempo = 0;
        this.troco = 0;
    }

    calcularParquimetro() {
        if (this.valor < 1) {
             return document.getElementById("mensagem").textContent = "Valor Insuficiente";
        }
        else if(this.valor >= 3) {
            this.tempo = 120;
            this.troco = this.valor - 3;
        }
        else if(this.valor >= 1.75) {
            this.tempo = 60;
            this.troco = this.valor - 1.75;
        }
        else {
            this.tempo = 30;
            this.troco = this.valor - 1;
        }

        this.mostrarResultado();
    }

    mostrarResultado() {
        document.getElementById("tempo").textContent = `Tempo: ${this.tempo} minutos`;
        document.getElementById("troco").textContent = `Troco: R$ ${this.troco.toFixed(2)}`;
    }
}

function iniciarParquimetro() {
    const valor = Number(document.getElementById("valor").value);

    const parquimetro = new Parquimetro(valor);

    parquimetro.calcularParquimetro();
}
