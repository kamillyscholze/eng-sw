const readline = require('readline');

class Cachorro {
  exibirPorte() {
    console.log("Cachorro: Porte Médio auau");
  }
}

class Gato {
  exibirPorte() {
    console.log("Gato: Porte Pequeno miau");
  }
}

class Passaro {
  exibirPorte() {
    console.log("Pássaro: Porte Muito Pequeno piu piu");
  }
}

class AnimalFactory {
  static criar(tipo) {
    if (tipo.toLowerCase() === "cachorro") return new Cachorro();
    if (tipo.toLowerCase() === "gato") return new Gato();
    if (tipo.toLowerCase() === "passaro") return new Passaro();
    return null;
  }
}

console.log("<<<< MILLY PETSHOP >>>>\n");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Qual animal você quer adotar? (cachorro - gato - passaro): ", function(tipoAnimal) {
  const animal = AnimalFactory.criar(tipoAnimal);

  if (animal) {
    console.log(`Você escolheu adotar um ${tipoAnimal}!`);
    animal.exibirPorte();
  } else {
    console.log("Desculpe, não temos esse tipo de animal disponível.");
  }

  rl.close();
});
