# Mini-Project: OOP Battle Simulation

**Environment:** Node

## Overview

A small class hierarchy — `Character`, `Warrior`, `Mage` — plus a
`simulateBattle(fighterA, fighterB)` function that runs two characters
against each other, turn by turn, until one wins. Fully covered by the Jest
tests in [`starter/characters.test.js`](starter/characters.test.js) — get
them passing.

## Requirements

Implement in [`starter/characters.js`](starter/characters.js):

1. **`Character`** (base class) — `constructor(name, health, attackPower)`;
   `isAlive()` (health > 0); `takeDamage(amount)` (health never goes below
   0); `attack(target)` (deals `attackPower` damage to `target`, returns the
   damage dealt); `describe()` (returns a readable string).
2. **`Warrior extends Character`** — `constructor(name, health,
   attackPower, defense)`; overrides `takeDamage` so incoming damage is
   reduced by `defense` first (never negative), then calls `super.takeDamage(...)`
   with the reduced amount.
3. **`Mage extends Character`** — `constructor(name, health, attackPower,
   mana)`; has `spellPower` (double `attackPower`) and `spellCost` (`10`);
   overrides `attack` so that if `mana >= spellCost`, it spends the mana and
   deals `spellPower` damage instead, otherwise falls back to
   `super.attack(target)` (a regular attack, no mana cost).
4. **`simulateBattle(fighterA, fighterB)`** — alternates turns (fighterA
   attacks first), building up a `log` array of readable turn-by-turn
   strings, until one fighter's health reaches 0 (cap the loop at 100
   rounds as a safety net against a stalemate). Returns
   `{ winner, log }`, where `winner` is the surviving `Character` instance
   (or `null` if somehow both are dead at the cap).

### Manual check

```js
const { Warrior, Mage, simulateBattle } = require('./characters');
const conan = new Warrior('Conan', 100, 15, 5);
const merlin = new Mage('Merlin', 80, 8, 30);
console.log(simulateBattle(conan, merlin).winner.name); // 'Conan'
```

## Stretch Goal

Add a third subclass, `Healer extends Character`, whose `attack(target)`
instead **heals itself** for a fixed amount (rather than damaging the
target) every third call (track a call counter) — otherwise attacks
normally. Write at least one Jest test confirming the heal actually
triggers on the third call and not before.

## Running it

```bash
npx jest day-50/mini-project/starter/characters.test.js    # red until implemented
npx jest day-50/mini-project/solution/characters.test.js   # reference implementation, all green
```
