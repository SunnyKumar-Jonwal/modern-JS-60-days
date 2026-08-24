// OOP Battle Simulation — Solution

class Character {
  constructor(name, health, attackPower) {
    this.name = name;
    this.health = health;
    this.attackPower = attackPower;
  }

  isAlive() {
    return this.health > 0;
  }

  takeDamage(amount) {
    this.health = Math.max(0, this.health - amount);
  }

  attack(target) {
    target.takeDamage(this.attackPower);
    return this.attackPower;
  }

  describe() {
    return `${this.name} (HP: ${this.health})`;
  }
}

class Warrior extends Character {
  constructor(name, health, attackPower, defense) {
    super(name, health, attackPower);
    this.defense = defense;
  }

  takeDamage(amount) {
    const reduced = Math.max(0, amount - this.defense);
    super.takeDamage(reduced);
  }
}

class Mage extends Character {
  constructor(name, health, attackPower, mana) {
    super(name, health, attackPower);
    this.mana = mana;
    this.spellPower = attackPower * 2;
    this.spellCost = 10;
  }

  attack(target) {
    if (this.mana >= this.spellCost) {
      this.mana -= this.spellCost;
      target.takeDamage(this.spellPower);
      return this.spellPower;
    }
    return super.attack(target);
  }
}

function simulateBattle(fighterA, fighterB) {
  const log = [];
  let attacker = fighterA;
  let defender = fighterB;
  let round = 0;
  const maxRounds = 100; // safety cap against infinite loops

  while (fighterA.isAlive() && fighterB.isAlive() && round < maxRounds) {
    const damage = attacker.attack(defender);
    log.push(`${attacker.name} hits ${defender.name} for ${damage} (${defender.name} HP: ${defender.health})`);
    if (!defender.isAlive()) {
      break;
    }
    [attacker, defender] = [defender, attacker];
    round += 1;
  }

  let winner = null;
  if (fighterA.isAlive() && !fighterB.isAlive()) {
    winner = fighterA;
  } else if (fighterB.isAlive() && !fighterA.isAlive()) {
    winner = fighterB;
  }

  return { winner, log };
}

module.exports = { Character, Warrior, Mage, simulateBattle };
