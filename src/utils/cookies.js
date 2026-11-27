const BASE_COST = 20
const COST_GROWTH = 1.15 // each grandma costs 15% more than the last

/** Price of the next grandma, rounded up so cookies always stay whole numbers. */
export function grandmaCost(grandmasOwned) {
  return Math.ceil(BASE_COST * COST_GROWTH ** grandmasOwned)
}
