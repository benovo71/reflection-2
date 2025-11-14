import Character from "./Character.js";
import Bowman from "./Bowman.js";
import Swordsman from "./Swordsman.js";
import Magician from "./Magician.js";
import Daemon from "./Daemon.js";
import Undead from "./Undead.js";
import Zombie from "./Zombie.js";

describe("Character methods", () => {
  let bowman;

  beforeEach(() => {
    bowman = new Bowman("Archer");
  });

  test("levelUp increases level, attack, defence and resets health", () => {
    bowman.levelUp();
    expect(bowman.level).toBe(2);
    expect(bowman.attack).toBe(30); // 25 * 1.2 = 30
    expect(bowman.defence).toBe(30);
    expect(bowman.health).toBe(100);
  });

  test("levelUp throws error when health is 0", () => {
    bowman.health = 0;
    expect(() => bowman.levelUp()).toThrow("Нельзя повысить левел умершего");
  });

  test("damage reduces health correctly", () => {
    bowman.damage(20);
    expect(bowman.health).toBeCloseTo(85);
  });

  test("damage does not reduce health below 0", () => {
    bowman.damage(200);
    expect(bowman.health).toBe(0);
  });

  test("damage with 0 points leaves health unchanged", () => {
    bowman.damage(0);
    expect(bowman.health).toBe(100);
  });

  test("damage throws error on negative points", () => {
    expect(() => bowman.damage(-10)).toThrow(
      "Урон не может быть отрицательным"
    );
  });

  test("base Character cannot be created with invalid name or type", () => {
    expect(() => new Character("A", "Bowman")).toThrow();
    expect(() => new Character("VeryLongName", "Bowman")).toThrow();
    expect(() => new Character("Hero", "Warrior")).toThrow();
  });

  test("should create all character types", () => {
    expect(() => new Bowman("Bob")).not.toThrow();
    expect(() => new Swordsman("Knight")).not.toThrow();
    expect(() => new Magician("Merlin")).not.toThrow();
    expect(() => new Daemon("Lucifer")).not.toThrow();
    expect(() => new Undead("Skeleton")).not.toThrow();
    expect(() => new Zombie("Walker")).not.toThrow();
  });
});
