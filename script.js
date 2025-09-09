const result = document.querySelector(".result")

const playHuman = (humanChoice) => {

    playTheGame(humanChoice, playMachine())

}

const playMachine = () => {
    const choices = ['rock', 'paper', 'scissors']
    const rondomNumber = Math.floor(Math.random() * 3)

    return choices[rondomNumber]
}

const playTheGame = (human, machine) => {

    console.log('Humano: ' + human + " Maquina: "+ machine)

    if(human === machine){
        result.innerHTML = "Empate!"
    }
    else if((human === 'rock' && machine === 'scissors') || 
    (human === 'paper' && machine === 'rock') || 
    (human === 'scissors' && machine === 'paper')){
        result.innerHTML = "Você Ganhou!"
    }
    else{
        result.innerHTML = "Você Perdeu!"
    }
}