// state: 'done', 'now', 'next' or 'later'
export const roadmap = [
  { state: 'done', title: 'The world', items: ['Eleven maps from level 1 to 110', 'Ten classes with 40 skills', '51 pets to collect', 'Tower, dungeons, duels and guild war', 'Garden, house, fishing and market'] },
  { state: 'done', title: 'Monster book and giants', items: ['22 new monsters', 'Giants on every map', 'Permanent bonuses', 'Auto quest'] },
  { state: 'done', title: 'Mounts and rare gold', items: ['48 mounts in four rarities', 'Equipment from wild monsters', 'Auras from +9 to +13'] },
  { state: 'now', title: 'Phone testing', items: ['Smooth 60 frames on real phones', 'Balance of classes and late maps', 'Fixes from the first testers'] },
  { state: 'next', title: 'Online server', items: ['One world for everybody, hosted in Singapore', 'Google sign-in, so your Master is never lost', 'Safe, encrypted connection'] },
  { state: 'next', title: 'Closed test on Google Play', items: ['A small group of testers', 'Two weeks of daily play', 'Their feedback goes into the game'] },
  { state: 'next', title: 'Open launch on Android', items: ['Free download on Google Play', 'First season pass', 'Guild war every evening'] },
  { state: 'later', title: 'After launch', items: ['New maps and Divine pets', 'iPhone version'] }
]
export const stateName = { done: 'Done', now: 'Working on it now', next: 'Next', later: 'Later' }
