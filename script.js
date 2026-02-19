let numSorteado = Math.floor(Math.random() * 100) + 1;

const capturaValor = () => document.getElementById("num").value;
function verificaValor(num) {
    document.getElementById("dica").textContent = "";
    console.log(numSorteado)
    if (num === numSorteado){
        
        
        document.getElementById("resultado").textContent = "Acertou!";
        numSorteado = Math.floor(Math.random() * 100) + 1;
    } else if( num <numSorteado){
            document.getElementById("resultado").textContent = "Errou!";
            document.getElementById("dica").textContent = "O número digitado é menor";

    } else{
            document.getElementById("resultado").textContent = "Errou!";
            document.getElementById("dica").textContent = "O número digitado é maior";

    }
} 
function adivinhaNumero() {
    const num = Number(capturaValor());
    verificaValor(num);
}