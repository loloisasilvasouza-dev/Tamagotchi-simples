//mapeamento dos elementos do html que será controlado pelo javascript//
const barrafome = document.querySelector('.barra.fome');
const barrafelicidade = document.querySelector('.barra.felicidade');
const btnAlimentar = document.getElementById('btn-Alimentar');
const btnCarinho = document.getElementById('btn-Carinho');
const statusTexto = document.getElementById('status-texto');

//cria a função para o botão "Alimentar"//
btnAlimentar.addEventListener('click',() => {
    //pega o valor atual da barra de fome//
    let valorAtual = Number(barrafome.value);

    //se ainda não estiver completamente cheio, aumenta 10 pontos//
    if (valorAtual < 100) {
        barrafome.value = valorAtual + 10;
    }
});

//cria a função para o botão "Carinho"//
btnCarinho.addEventListener('click', () => {
    //pega o valor atual da barra de felicidade//
    let valorAtual = Number(barrafelicidade.value);

    //se ainda não estiver completamente cheio, aumenta 15 pontos//
    if (valorAtual < 100) {
        barrafelicidade.value = valorAtual + 15;
    }
});
//diminui os status conforme o tempo passa//
setInterval(() => {
    //diminui a fome//  
    let fomeAtual = Number (barrafome.value);
    if (fomeAtual > 0) {
        barrafome.value = fomeAtual - 5; //perde 5 pontos de fome//
    }

    //diminui felicidade//
    let felicidadeAtual = Number (barrafelicidade.value);
    if (felicidadeAtual > 0) {
        barrafelicidade.value = felicidadeAtual - 3; //perde 3 pontos de felicidade//
    }

    //o gatinho passou fome?//
    if (Number(barrafome.value) <= 0) {
        statusTexto.innerText = "💀 GAME OVER"; //mostra o emoji de caveira no paragrafo//
        
        //desativa os botoes para impedir cliques apois o game over//
        btnAlimentar.disabled = true;
        btnCarinho.disabled = true;

        //muda o visual dos botões para indicar que acabou//
        btnAlimentar.style.backgroundColor = '#ccc';
        btnCarinho.style.backgroundColor = '#ccc';
        btnAlimentar.style.cursor = "not-allowed";
        btnCarinho.style.cursor = "not-allowed";
    } else {
        //exibido enquanto ele estiver vivo//
        statusTexto.innerText = "Seu gatinho está bem!";
    }

    console.log(`status atuais -> fome: ${barrafome.value} | felicidade: ${barrafelicidade.value}`);
}, 3000); //3000= 3segunddos//