class AbrigoAnimais {
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    let listBrinquedosP1 = this.tratarDadosDeEntrada(brinquedosPessoa1);
    let listBrinquedosP2 = this.tratarDadosDeEntrada(brinquedosPessoa2);
    let listOrdemAnimais = this.tratarDadosDeEntrada(ordemAnimais);

    if(!this.validarDados(listBrinquedosP1, 'Brinquedo') || !this.validarDados(listBrinquedosP2, 'Brinquedo')){
      return { erro: "Brinquedo inválido", lista: null };
    }

    if(!this.validarDados(listOrdemAnimais, 'Animal')){
      return { erro: "Animal inválido", lista: null };
    }

    let resultadoAdocao = this.realizaAdocao(listOrdemAnimais, listBrinquedosP1, listBrinquedosP2)
    return { erro: null, lista: resultadoAdocao }
  }

  tratarDadosDeEntrada(texto) {
    let resultado = texto.split(',').map(item => item.trim()); 
    return resultado;
  }

  validarDados(dados, tipo) {
    // duplicidades
    let dadosSemDuplicidade = [];
    for(const item of dados){
        if(!dadosSemDuplicidade.includes(item)){
          dadosSemDuplicidade.push(item)
        }
    }
    if(dadosSemDuplicidade.length != dados.length){
      return false;
    }

    //inválidos
    let listaReferencia = [];
    if(tipo == 'Brinquedo'){
      listaReferencia = ['RATO', 'BOLA', 'LASER', 'CAIXA', 'NOVELO', 'SKATE']
    } else {
      listaReferencia = ['Rex', 'Mimi', 'Fofo', 'Zero', 'Bola', 'Bebe', 'Loco']
    }

    for(const item of dados){
      if(!listaReferencia.includes(item)){
        return false;
      }
    }

    return true;

  }

  validarBrinquedosPessoaAnimal(brinquedosAnimal, brinquedosPessoa) {
      let index = 0
      let match = false
      for(const brinquedo of brinquedosPessoa) {
        if(brinquedosAnimal[index] === brinquedo) {
          index++
        }
        if(index === brinquedosAnimal.length) {
          match = true
        }
      }

      return match
  }

  realizaAdocao(ordemAnimais, listaBrinquedosP1, listaBrinquedosP2) {
    const animaisReferencia = {
      'Rex': { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
      'Mimi': { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
      'Fofo': { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      'Zero': { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
      'Bola': { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      'Bebe': { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      'Loco': { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] }
    };

    const animaisOrdenados = ordemAnimais.sort();
    const resultado = []
    const animaisAdotadosP1 = 0
    const animaisAdotadosP2 = 0
    for(const animal of animaisOrdenados) {
      // const tipoAnimal = animaisReferencia[animal].tipo
      const brinquedosAnimal = animaisReferencia[animal].brinquedos

      if(animal === "Loco") {
        if(animaisAdotadosP1 < 3 && animaisAdotadosP1 > 0 && listaBrinquedosP1.every(item => brinquedosAnimal.includes(item))) {
          resultado.push(`${animal} - pessoa 1`);
        } else if(animaisAdotadosP2 < 3 && animaisAdotadosP2 > 0 && listaBrinquedosP2.every(item => brinquedosAnimal.includes(item))) {
          resultado.push(`${animal} - pessoa 2`);
        } else {
          resultado.push(`${animal} - abrigo`)
        }
      } else {
        let matchP1 = this.validarBrinquedosPessoaAnimal(brinquedosAnimal, listaBrinquedosP1)
        let matchP2 = this.validarBrinquedosPessoaAnimal(brinquedosAnimal, listaBrinquedosP2)
        
        if(matchP1 && !matchP2 && animaisAdotadosP1 < 3) {
          resultado.push(`${animal} - pessoa 1`);
        } else if(matchP2 && !matchP1 && animaisAdotadosP2 < 3) {
          resultado.push(`${animal} - pessoa 2`);
        } else {
          resultado.push(`${animal} - abrigo`)
        }
      }
    }

    return resultado;

  }
}

export { AbrigoAnimais as AbrigoAnimais };
