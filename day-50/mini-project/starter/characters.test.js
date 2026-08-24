const { Character, Warrior, Mage, simulateBattle } = require('./characters');

describe('Character', () => {
  let hero;

  beforeEach(() => {
    hero = new Character('Hero', 50, 10);
  });

  test('starts alive with full health', () => {
    expect(hero.isAlive()).toBe(true);
    expect(hero.health).toBe(50);
  });

  test('takeDamage reduces health', () => {
    hero.takeDamage(20);
    expect(hero.health).toBe(30);
  });

  test('health never goes below zero', () => {
    hero.takeDamage(1000);
    expect(hero.health).toBe(0);
  });

  test('isAlive becomes false at zero health', () => {
    hero.takeDamage(50);
    expect(hero.isAlive()).toBe(false);
  });

  test('attack deals attackPower damage to the target', () => {
    const target = new Character('Target', 30, 5);
    hero.attack(target);
    expect(target.health).toBe(20);
  });
});

describe('Warrior', () => {
  test('defense reduces incoming damage', () => {
    const warrior = new Warrior('Conan', 100, 15, 5);
    warrior.takeDamage(12);
    expect(warrior.health).toBe(93); // 12 - 5 defense = 7 actual damage
  });

  test('defense never causes negative damage (health cannot increase)', () => {
    const warrior = new Warrior('Conan', 100, 15, 20);
    warrior.takeDamage(5); // less than defense
    expect(warrior.health).toBe(100);
  });

  test('Warrior is still a Character', () => {
    const warrior = new Warrior('Conan', 100, 15, 5);
    expect(warrior instanceof Character).toBe(true);
  });
});

describe('Mage', () => {
  test('attack casts a spell for double attackPower when mana allows', () => {
    const mage = new Mage('Merlin', 80, 8, 30);
    const target = new Character('Target', 100, 0);
    const damageDealt = mage.attack(target);
    expect(damageDealt).toBe(16); // 8 * 2
    expect(target.health).toBe(84);
    expect(mage.mana).toBe(20); // 30 - spellCost of 10
  });

  test('attack falls back to a regular attack when mana runs out', () => {
    const mage = new Mage('Merlin', 80, 8, 5); // starts below spellCost
    const target = new Character('Target', 100, 0);
    const damageDealt = mage.attack(target);
    expect(damageDealt).toBe(8); // regular attackPower, not spellPower
    expect(mage.mana).toBe(5); // unchanged — no mana spent
  });
});

describe('simulateBattle', () => {
  test('returns the character with remaining health as the winner', () => {
    const conan = new Warrior('Conan', 100, 15, 5);
    const merlin = new Mage('Merlin', 80, 8, 30);
    const { winner } = simulateBattle(conan, merlin);
    expect(winner.name).toBe('Conan');
  });

  test('the loser ends the battle at 0 health', () => {
    const conan = new Warrior('Conan', 100, 15, 5);
    const merlin = new Mage('Merlin', 80, 8, 30);
    simulateBattle(conan, merlin);
    expect(merlin.health).toBe(0);
  });

  test('produces a non-empty battle log', () => {
    const a = new Character('A', 20, 10);
    const b = new Character('B', 20, 5);
    const { log } = simulateBattle(a, b);
    expect(log.length).toBeGreaterThan(0);
  });
});
