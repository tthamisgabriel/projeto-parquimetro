class Parquimetro {
    constructor(valorInserido) {
        this.valor = valorInserido;
    }

    calcular() {
        if (this.valor < 1) {
            return "Valor insuficiente. O mínimo é R$1,00.";
        }

        let tempo = 0;
        let troco = 0;

       
        if (this.valor >= 3) {
            tempo = 120; 
            troco = this.valor - 3;
        } else if (this.valor >= 2) {
            tempo = 60; 
            troco = this.valor - 2;
        } else if (this.valor >= 1) {
            tempo = 30; 
            troco = this.valor - 1;
        }

        return `Tempo: ${tempo} minutos<br>Troco: R$ ${troco.toFixed(2)}`;
    }
}



document.getElementById("btnCalcular").addEventListener("click", function () {
    const valorDigitado = parseFloat(document.getElementById("valor").value);

    const parquimetro = new Parquimetro(valorDigitado);

    document.getElementById("resultado").innerHTML = parquimetro.calcular();

});

// Botão de limpar
document.getElementById("btnLimpar").addEventListener("click", function () {
    document.getElementById("valor").value = "";      // limpa o input
    document.getElementById("resultado").innerHTML = ""; // limpa o resultado
});
