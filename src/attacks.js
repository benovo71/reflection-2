export function getSpecialAttacks(character) {
  const { special = [] } = character;

  return special.map(({ id, name, icon, description = 'Описание недоступно' }) => ({
    id,
    name,
    icon,
    description,
  }));
}