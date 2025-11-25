export function orderByProps(obj, order = []) {
  const result = [];
  const usedKeys = new Set();

  for (const key of order) {
    if (key in obj) {
      result.push({ key: key, value: obj[key] });
      usedKeys.add(key);
    }
  }

  const restKeys = [];
  for (const key in obj) {
    if (Object.hasOwn(obj, key) && !usedKeys.has(key)) {
      restKeys.push(key);
    }
  }

  restKeys.sort();

  for (const key of restKeys) {
    result.push({ key: key, value: obj[key] });
  }

  return result;
}