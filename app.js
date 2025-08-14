//let titulo = document.querySelector('h1');
//titulo.innerHTML = 'Qual o número secreto?';

//let paragrafo = document.querySelector('p');
//paragrafo.innerHTML = 'Digite um número abaixo de 1 a 20.';
let listaDeNumerosSorteados = [];
let limiteDeNumerosSorteados = 30;
let numeroSecreto = gerarNumeroAleatorio;
let tentativas = 1;

//ABAIXO ESTÁ FUNÇÃO PARA DIMINUIR REPETIÇÃO DE CÓDIGO DE VARIAVES QUE TEM O MESMO OBJETIVO, COMO PARAGRAFOS E TITULOS DO SITE!

function exibirTextoNaTela(Tag, texto) {
    let campo = document.querySelector(Tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});
}

function exibirMensagemInicial() {
    exibirTextoNaTela('h1', 'Qual o número secreto?');
    exibirTextoNaTela('p', 'Digite um número abaixo de 1 a 30.');
}

exibirMensagemInicial();    

function verificarChute() {
    let chute = document.querySelector('input').value;
    
    if (chute == numeroSecreto) {
        exibirTextoNaTela ('h1', 'Você acertou!');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Parabéns, você descobriu o número secreto com ${tentativas} ${palavraTentativa}!`;
        exibirTextoNaTela ('p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (chute > numeroSecreto){
            exibirTextoNaTela ('p','O número secreto é menor.');
        } else {
            exibirTextoNaTela ('p', 'O número secreto é maior.');
        } tentativas++;
        limparCampo();
    }
}

function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * limiteDeNumerosSorteados + 1); 
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;
    
    if(quantidadeDeElementosNaLista == limiteDeNumerosSorteados){
        listaDeNumerosSorteados = [];
    }
    if(listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    } else {
        listaDeNumerosSorteados.push(numeroEscolhido);
        console.log(listaDeNumerosSorteados);
        return numeroEscolhido;
    }
}

function limparCampo() {
    chute = document.querySelector('input');
    chute.value = '';
}

reiniciarJogo();

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo(); 
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}
