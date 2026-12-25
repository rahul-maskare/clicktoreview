// Categories: [emoji, label, ...things a customer can tap]
const TYPES = {
  shop: ['🏪','General Store','product quality','price','variety','staff','billing speed','cleanliness'],
  cafe: ['☕','Cafe & Restaurant','food taste','tea and coffee','snacks','freshness','service','waiting time','seating','cleanliness','price'],
  sweets: ['🍰','Bakery & Sweets','taste','freshness','variety','packing','hygiene','service','price'],
  grocery: ['🛒','Grocery','freshness','stock','price','packing','home delivery','staff'],
  clothing: ['👕','Clothing & Footwear','collection','fabric quality','fitting','sizes','trial room','price','staff'],
  electronics: ['📱','Mobile & Electronics','product range','genuine products','price','demo','after-sales support','staff'],
  service: ['💼','Services','quality of work','communication','timing','price','follow-up','staff'],
  health: ['🏥','Clinic & Medical','care','explanation','waiting time','cleanliness','medicine availability','staff'],
  beauty: ['💇','Salon & Fitness','results','hygiene','staff skill','equipment','timing','ambience','price'],
  auto: ['🔧','Auto & Garage','quality of work','delivery time','price','spare parts','updates','staff'],
  education: ['🎓','Education','teaching','doubt solving','study material','communication','facilities','staff'],
  place: ['📍','Public Place','cleanliness','upkeep','lighting','seating','access','atmosphere']
};

const OPEN = {
  low: ['My visit to {n} was disappointing.', 'I was not happy with my experience at {n}.', '{n} did not meet my expectations.'],
  mid: ['My visit to {n} was okay.', 'I had an average experience at {n}.', '{n} was fine overall, with room to improve.'],
  high: ['I had a really good experience at {n}.', 'I am happy with my visit to {n}.', 'My visit to {n} went very well.']
};
const GOOD = ['I liked the {x}.', 'The {x} stood out for me.', 'I was pleased with the {x}.', 'What worked well for me was the {x}.'];
const BAD = ['The {x} could be better.', 'I was not satisfied with the {x}.', 'I hope they improve the {x}.', 'What needs work is the {x}.'];
const CLOSE = {
  low: ['I hope this gets sorted out.', 'I hope the team looks into this.'],
  mid: ['A few changes would make it better.', 'I hope it improves further.'],
  high: ['I would happily visit again.', 'Thank you to the team.']
};

// Words only what the customer tapped. "turn" picks a different wording.
function makeReview(name, stars, good, bad, turn) {
  if (!stars) return '';
  const level = stars <= 2 ? 'low' : stars === 3 ? 'mid' : 'high';
  const pick = (a, k = 0) => a[(turn + k) % a.length];
  const list = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a.at(-1) : a[0];
  const out = [pick(OPEN[level]).replace('{n}', name)];
  if (good.length) out.push(pick(GOOD, 1).replace('{x}', list(good)));
  if (bad.length) out.push(pick(BAD, 2).replace('{x}', list(bad)));
  out.push(pick(CLOSE[level], 1));
  return out.join(' ');
}
