function playSound(){
    const clickSound = document.getElementById('selecionaSom');
    clickSound.play();
}

function submitQuiz(){
    let respostasCorretas = {
        q1:'A',
        q2:'C',
        q3:'C',
        q4:'D',
        q5:'A',
        q6:'A',
        q7:'C',
        q8:'A',
        q9:'A',
        q10:'A',

    };

    const form = document.getElementById('quiz-form');
    let score = 0;
    
    for(key in respostasCorretas){
        let respostaUsuario = form.elements[key].value

        if(respostaUsuario === respostasCorretas[key]){
            score++;
        }
    }

    let mensagemAcertos;
    if(score == 10){
        const venceuSom = document.getElementById('venceuSom');
        venceuSom.play();
        mensagemAcertos = "Parabens!! Você é expert quando o assunto é Marvel";
    }
    else if (score >= 7){
        const quaseSom = document.getElementById('quaseSom');
        quaseSom.play();
        mensagemAcertos = "Quase!! Você quase conseguiu, tente novamente ";
    }
    else if (score >= 4){
        const bomSom = document.getElementById('bomSom');
        bomSom.play();
        mensagemAcertos = "Você tem um breve conhecimento, mas pode melhorar";
    }

    else{
        const perdeuSom = document.getElementById('perdeuSom');
        perdeuSom.play();
        mensagemAcertos = "Você pode assistir mais filmes e conhecer mais sobre!";
    }

    const resultado = document.getElementById('resultado');
    resultado.innerHTML = `Acertou ${score} de 10 perguntas --- ${mensagemAcertos} ---`;


    document.getElementById('resetButton').disabled = false;
    document.getElementById('submitQuiId').disabled = true;
}

function resetQuiz(){
    const form = document.getElementById('quiz-form');
    form.reset();
    
    let options = document.querySelectorAll('input[type="radio"]');
    options.forEach(option =>{
        option.disabled = false;
    });

    const resultado = document.getElementById('resultado');
    resultado.innerHTML = '';

    document.getElementById('submitQuiId').disabled = false;
    document.getElementById('resetButton').disabled = true;

}