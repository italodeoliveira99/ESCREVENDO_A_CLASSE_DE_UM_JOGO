// Classe que representa um herói de uma aventura
class Heroi {
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;
  }

  atacar() {
    let ataque;

    // Define o tipo de ataque de acordo com o tipo do herói
    switch (this.tipo.toLowerCase()) {
      case 'mago':
        ataque = ' magia';
        break;
      case 'guerreiro':
        ataque = ' espada';
        break;
      case 'monge':
        ataque = ' artes marciais';
        break;
      case 'ninja':
        ataque = ' shuriken';
        break;
      default:
        ataque = 'realizou um ataque desconhecido';
    }

    console.log(`O ${this.tipo} atacou usando ${ataque}`);
  }
}

// Exemplos de uso:
const heroi1 = new Heroi('Arthas', 30, 'guerreiro');
const heroi2 = new Heroi('Merlin', 150, 'mago');
const heroi3 = new Heroi('Li Shen', 40, 'monge');
const heroi4 = new Heroi('Ryu', 25, 'ninja');

heroi1.atacar(); // O guerreiro atacou usando usou espada
heroi2.atacar(); // O mago atacou usando usou magia
heroi3.atacar(); // O monge atacou usando usou artes marciais
heroi4.atacar(); // O ninja atacou usando usou shuriken