import Character from './Character.js';
import Bowman from './Bowman.js';
import Swordsman from './Swordsman.js';
import Magician from './Magician.js';
import Daemon from './Daemon.js';
import Undead from './Undead.js';
import Zombie from './Zombie.js';

describe('Character', () => {
  test('should create Bowman with correct properties', () => {
    const bowman = new Bowman('Archer');
    expect(bowman).toEqual({
      name: 'Archer',
      type: 'Bowman',
      health: 100,
      level: 1,
      attack: 25,
      defence: 25,
    });
  });

  test('should create Swordsman with correct properties', () => {
    const swordsman = new Swordsman('Knight');
    expect(swordsman).toEqual({
      name: 'Knight',
      type: 'Swordsman',
      health: 100,
      level: 1,
      attack: 40,
      defence: 10,
    });
  });

  test('should create Magician with correct properties', () => {
    const magician = new Magician('Merlin');
    expect(magician).toEqual({
      name: 'Merlin',
      type: 'Magician',
      health: 100,
      level: 1,
      attack: 10,
      defence: 40,
    });
  });

  test('should create Daemon with correct properties', () => {
    const daemon = new Daemon('Lucifer');
    expect(daemon).toEqual({
      name: 'Lucifer',
      type: 'Daemon',
      health: 100,
      level: 1,
      attack: 10,
      defence: 40,
    });
  });

  test('should create Undead with correct properties', () => {
    const undead = new Undead('Skeleton');
    expect(undead).toEqual({
      name: 'Skeleton',
      type: 'Undead',
      health: 100,
      level: 1,
      attack: 25,
      defence: 25,
    });
  });

  test('should create Zombie with correct properties', () => {
    const zombie = new Zombie('Walker');
    expect(zombie).toEqual({
      name: 'Walker',
      type: 'Zombie',
      health: 100,
      level: 1,
      attack: 40,
      defence: 10,
    });
  });

  test('should throw error for name too short', () => {
    expect(() => new Character('A', 'Bowman')).toThrow('Имя должно быть строкой от 2 до 10 символов');
  });

  test('should throw error for name too long', () => {
    expect(() => new Character('VeryLongName', 'Bowman')).toThrow('Имя должно быть строкой от 2 до 10 символов');
  });

  test('should throw error for invalid type', () => {
    expect(() => new Character('Hero', 'Warrior')).toThrow('Недопустимый тип персонажа');
  });
});