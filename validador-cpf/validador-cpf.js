// critérios para um cpf ser valido:
//                  tamanho == 11

const validor = (cpf)=>{
    // criando variáveis
    let decimo = null
    let decimoprimeiro = null
    let digitos = cpf
    // realizando cálculos
    let c1 = 10
    let c2 = 10
    let somanoveD1 = 0
    let somanoveD2 = 0
    for (let i = 0; i < 10;i ++ ){
        let novo = Number(digitos[i])
        if (i < 9) {
            somanoveD1 += (novo * c1)
            c1 --
        }
        if (i > 0){
            somanoveD2 += (novo * c2) 
            c2 --
        }
    
    }
    const resto1 = somanoveD1 % 11
    const resto2 = somanoveD2 % 11

    if (resto1 == 0 || resto1 == 1){decimo = 0}
    else{decimo = 11 - resto1}

    if (resto2 == 0 || resto2 == 1 ){decimoprimeiro = 0}
    else{decimoprimeiro = 11 - resto2}

    if (digitos[9] == decimo && digitos[10] == decimoprimeiro){
        return "CPF VÁLIDO"
    }
    else{return "CPF INVÁLIDO"}
    
}



