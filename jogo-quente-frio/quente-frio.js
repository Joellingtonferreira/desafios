const jogoQuenteFrio = () =>{
    // sorteiando um número
    const num_secreto = Math.floor(Math.random() * (100 - 1 + 1)) + 1
    let distancia = null
    let tentativa = 0
    while(true){

        let usuario = Number(prompt("Qual é um número sorteiado? "))
        tentativa++
        // calculando a distância 
        if (usuario == num_secreto) return alert("Parabéns você acertou! " + "O número era "+ num_secreto+ " .Ao todo foram " + tentativa + " tentativa(s)")
        if (num_secreto > usuario) {distancia = num_secreto - usuario}
        else {distancia = usuario - num_secreto}

        // apresentando mensagens ao usuário com base no valor da distância
        if (distancia < 5) { alert("Muito quente")}
        else if (distancia < 15 && distancia >= 5) {alert("Quente")}
        else if (distancia >= 15) {alert("Frio") }
    }
}
jogoQuenteFrio()