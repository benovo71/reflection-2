import { orderByProps } from '../src/order';

describe('orderByProps', () => {
  const obj = { name: 'мечник', health: 10, level: 2, attack: 80, defence: 40 };

  test('сортирует по заданному порядку и алфавиту', () => {
    const order = ['name', 'level'];
    const result = orderByProps(obj, order);

    expect(result).toEqual([
      { key: 'name', value: 'мечник' },
      { key: 'level', value: 2 },
      { key: 'attack', value: 80 },
      { key: 'defence', value: 40 },
      { key: 'health', value: 10 },
    ]);
  });

  test('работает при пустом order', () => {
    const result = orderByProps(obj, []);
    expect(result).toEqual([
      { key: 'attack', value: 80 },
      { key: 'defence', value: 40 },
      { key: 'health', value: 10 },
      { key: 'level', value: 2 },
      { key: 'name', value: 'мечник' },
    ]);
  });

  test('работает с пустым объектом', () => {
    const result = orderByProps({}, ['a', 'b']);
    expect(result).toEqual([]);
  });

  test('игнорирует унаследованные свойства', () => {
    const parent = { inherited: 'value' };
    const child = Object.create(parent);
    child.own = 'prop';
    const result = orderByProps(child, []);
    expect(result).toEqual([{ key: 'own', value: 'prop' }]);
  });

  test('сохраняет порядок из order даже при повторах', () => {
    const result = orderByProps({ a: 1, b: 2, c: 3 }, ['c', 'a', 'b']);
    expect(result).toEqual([
      { key: 'c', value: 3 },
      { key: 'a', value: 1 },
      { key: 'b', value: 2 },
    ]);
  });

  test('работает, если в order есть несуществующие ключи', () => {
    const result = orderByProps({ a: 1 }, ['b', 'a']);
    expect(result).toEqual([{ key: 'a', value: 1 }]);
  });
});