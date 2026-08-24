// OOP Battle Simulation — Starter
// Implement each class/function so characters.test.js passes.
// Run: npx jest day-50/mini-project/starter/characters.test.js

class Character {
  constructor(name, health, attackPower) {
    // TODO: set this.name, this.health, this.attackPower
  }

  isAlive() {
    // TODO
  }

  takeDamage(amount) {
    // TODO: reduce this.health, never below 0
  }

  attack(target) {
    // TODO: deal this.attackPower damage to target, return the damage dealt
  }

  describe() {
    // TODO: return a readable string
  }
}

class Warrior extends Character {
  constructor(name, health, attackPower, defense) {
    super(name, health, attackPower);
    // TODO: set this.defense
  }

  takeDamage(amount) {
    // TODO: reduce `amount` by this.defense (never negative), then
    // call super.takeDamage() with the reduced amount
  }
}

class Mage extends Character {
  constructor(name, health, attackPower, mana) {
    super(name, health, attackPower);
    // TODO: set this.mana, this.spellPower (2x attackPower), this.spellCost (10)
  }

  attack(target) {
    // TODO: if this.mana >= this.spellCost, spend it and deal spellPower
    // damage; otherwise fall back to super.attack(target)
  }
}

function simulateBattle(fighterA, fighterB) {
  // TODO: alternate turns starting with fighterA, build up a `log` array of
  // readable strings, stop when either fighter's health reaches 0 (cap at
  // 100 rounds), return { winner, log }
}

module.exports = { Character, Warrior, Mage, simulateBattle };
