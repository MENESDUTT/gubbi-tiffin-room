import { getCollection, type CollectionEntry } from 'astro:content';

export type MenuSection = CollectionEntry<'menu'>['data'] & { id: string };
export type Dish = MenuSection['items'][number];

export async function getMenu(): Promise<MenuSection[]> {
  const entries = await getCollection('menu');
  return entries
    .map((entry) => ({ ...entry.data, id: entry.id }))
    .sort((a, b) => a.order - b.order);
}

export function getPopularDishes(menu: MenuSection[]): Dish[] {
  return menu.flatMap((section) => section.items).filter((dish) => dish.popular);
}

/** The cheapest and dearest dish, for example "₹20–₹150". */
export function getPriceRange(menu: MenuSection[]): string {
  const prices = menu.flatMap((section) => section.items).map((dish) => dish.price);
  return `₹${Math.min(...prices)}–₹${Math.max(...prices)}`;
}

/** The kitchen uses no meat, fish or egg, so a dish without dairy is vegan. */
export function isVegan(dish: Dish): boolean {
  return !dish.contains.includes('dairy');
}
