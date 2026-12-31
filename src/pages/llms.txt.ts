import type { APIRoute } from 'astro';
import { restaurant } from '../data/restaurant';
import { formatTime } from '../lib/hours';
import { getMenu, isVegan } from '../lib/menu';

/**
 * A plain-text copy of the key facts and the whole menu at /llms.txt.
 * It's a proposed convention (https://llmstxt.org) that not every AI tool reads.
 * The menu page and its structured data do the main work.
 */
export const GET: APIRoute = async ({ site }) => {
  const { address } = restaurant;

  const sections = (await getMenu()).map((section) => {
    const when = section.served
      ? `${formatTime(section.served.from)} to ${formatTime(section.served.until)}`
      : 'all day';
    const dishes = section.items.map((dish) => {
      const notes = [
        dish.contains.length > 0 && `contains ${dish.contains.join(', ')}`,
        isVegan(dish) && 'vegan',
      ].filter(Boolean);
      return `- ${dish.name} (${dish.kannada}), ₹${dish.price}: ${dish.description} [${notes.join('; ')}]`;
    });
    return `### ${section.title} (${when})\n\n${dishes.join('\n')}`;
  });

  return new Response(`# ${restaurant.name}

> ${restaurant.description}

- Address: ${address.street}, ${address.area}, ${address.city} ${address.postalCode}
- Hours: ${restaurant.hoursSummary}
- Phone: ${restaurant.phone.display}
- Food: vegetarian, no egg
- Payment: UPI, cash or card

## Pages

- [Menu and prices](${new URL('/menu/', site)}): every dish, with ingredients to avoid marked
- [Visit](${new URL('/visit/', site)}): opening hours, address, parking and payment

## Menu

${sections.join('\n\n')}
`);
};
