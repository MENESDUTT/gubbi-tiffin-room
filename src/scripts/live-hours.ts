/**
 * Fills in the parts of the page that depend on the current time:
 *   data-open-status           "Open now, until 9 pm"
 *   data-from + data-until     shows a "Serving now" badge during those hours
 *
 * The pages already show the normal opening hours in their HTML,
 * so nothing is lost if this script doesn't run.
 */
import { restaurant } from '../data/restaurant';
import { getOpenStatus, isServing } from '../lib/hours';

const REFRESH_MS = 60_000;

function update() {
  const now = new Date();
  const status = getOpenStatus(restaurant.openingHours, now);

  for (const element of document.querySelectorAll<HTMLElement>('[data-open-status]')) {
    element.textContent = status.text;
    element.dataset.openStatus = status.isOpen ? 'open' : 'closed';
  }

  for (const badge of document.querySelectorAll<HTMLElement>('[data-from][data-until]')) {
    const served = { from: badge.dataset.from!, until: badge.dataset.until! };
    badge.hidden = !isServing(served, restaurant.openingHours, now);
  }
}

update();
setInterval(update, REFRESH_MS);
