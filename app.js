let listaDeNumerosSorteados = [];
let numeroLimite = 100;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;
function exibirTextoNaTela (tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});
}
function exibirMensagemInicio(){
    exibirTextoNaTela('h1', 'Bem vindo ao jogo do numero secreto');
    exibirTextoNaTela('p', 'Escolha um numero entre 1 e 100');    
}

exibirTextoNaTela('h1', 'Bem vindo ao jogo do numero secreto');
exibirTextoNaTela('p', 'Escolha um numero entre 1 e 100');    
function verificarChute(){
    let chute = document.querySelector('input').value;
    if(chute == numeroSecreto){
    exibirTextoNaTela('h1', 'ACERTOU!!');
    let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
    let mensagemTentativa = `voce descobriu o numero secreto com ${tentativas} ${palavraTentativa}!`;
    exibirTextoNaTela(`p`, mensagemTentativa);
    document.getElementById('reiniciar').removeAttribute ('disabled');
}   else{
    if(chute > numeroSecreto){
        exibirTextoNaTela('p', 'o numero secreto é menor');
    } else{
        exibirTextoNaTela('p','o numero secreto é maior');
    } tentativas++;
      limparCampo();  
}  

}
function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeLista = listaDeNumerosSorteados.length;

    if (quantidadeLista == numeroLimite){
        listaDeNumerosSorteados = [];
    }
    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    } else {
        listaDeNumerosSorteados.push(numeroEscolhido);
        console.log(listaDeNumerosSorteados);
        return numeroEscolhido;
    }
}

function limparCampo(){
    chute = document.querySelector ('input');
    chute.value = '';
}
function reiniciarJogo(){
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicio();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}
