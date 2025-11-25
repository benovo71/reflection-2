import { getSpecialAttacks } from '../src/attacks.js';

describe('getSpecialAttacks', () => {
  test('возвращает правильный массив с описаниями', () => {
    const character = {
      name: 'Лучник',
      special: [
        {
          id: 8,
          name: 'Двойной выстрел',
          icon: 'http://...',
          description: 'Двойной выстрел наносит двойной урон',
        },
        {
          id: 9,
          name: 'Нокаутирующий удар',
          icon: 'http://...',
        },
      ],
    };

    const result = getSpecialAttacks(character);

    expect(result).toEqual([
      {
        id: 8,
        name: 'Двойной выстрел',
        icon: 'http://...',
        description: 'Двойной выстрел наносит двойной урон',
      },
      {
        id: 9,
        name: 'Нокаутирующий удар',
        icon: 'http://...',
        description: 'Описание недоступно',
      },
    ]);
  });

  test('работает с пустым массивом special', () => {
    const character = { special: [] };
    expect(getSpecialAttacks(character)).toEqual([]);
  });

  test('работает, если поле special отсутствует', () => {
    const character = { name: 'Воин' };
    expect(getSpecialAttacks(character)).toEqual([]);
  });

  test('сохраняет только нужные поля', () => {
    const character = {
      special: [
        {
          id: 1,
          name: 'Атака',
          icon: 'http://...',
          description: 'Описание',
          extraField: 'не должно попасть',
        },
      ],
    };

    const result = getSpecialAttacks(character);
    expect(result[0]).not.toHaveProperty('extraField');
    expect(Object.keys(result[0])).toEqual(['id', 'name', 'icon', 'description']);
  });
});