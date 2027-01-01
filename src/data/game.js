export const summons = [
  { id: 'drake', name: 'Dragon Sovereign', tier: 'Divine', element: 'Flame', line: 'One of five Divine pets. Fire follows every step.' },
  { id: 'phoenix', name: 'Phoenix Empress', tier: 'SSR', element: 'Flame', line: 'Her feathers burn in a ring around the target.' },
  { id: 'kirin', name: 'Thunder Kirin', tier: 'SSR', element: 'Spark', line: 'One step, one bolt from a clear sky.' }
]

export const classes = [
  { id: 'assassin', name: 'Assassin', color: '#ff3d8f', weapon: 'Twin daggers', perk: 'Critical hits', skills: [['Shadow Stab', 'Two daggers in one spot, with a high chance of a critical hit.'], ['Phantom Dance', 'Shadows of you cut everything around the target.'], ['Thousand Cuts', 'Vanish, then a storm of blades from every side.']], bless: 'Death Mark' },
  { id: 'ranger', name: 'Ranger', color: '#35c96f', weapon: 'Light bow', perk: 'Never misses, breaks armor', skills: [['Piercing Arrow', 'An arrow of light that ignores half of the armor.'], ['Arrow Rain', 'Arrows fall on a wide area and slow enemies.'], ['Phoenix Shot', 'A burning bird of light that ignores armor.']], bless: 'Eagle Eye' },
  { id: 'souleater', name: 'Souleater', color: '#e0213f', weapon: 'Soul scythe', perk: 'Heals from damage dealt', skills: [['Soul Reap', 'The scythe heals you for a third of the damage.'], ['Death Spiral', 'Spinning scythes heal you and your pets.'], ['Harvest Moon', 'A giant scythe takes the souls of all enemies.']], bless: 'Blood Moon' },
  { id: 'knight', name: 'Knight', color: '#ffc23a', weapon: 'Sword and shield', perk: 'Most health, protects pets', skills: [['Shield Charge', 'A heavy hit that stuns and guards you.'], ['Holy Quake', 'Breaks the ground, stuns enemies and heals the team.'], ['Sword of Kings', 'A giant sword from the sky shields the whole team.']], bless: 'Royal Aegis' },
  { id: 'gunner', name: 'Gunner', color: '#ff7a26', weapon: 'Twin pistols', perk: 'Fast shots, dodges', skills: [['Rapid Fire', 'Six quick shots.'], ['Grenade Storm', 'Grenades explode around the target.'], ['Orbital Cannon', 'A beam from space.']], bless: 'Overclock' },
  { id: 'wizard', name: 'Wizard', color: '#4fb8ff', weapon: 'Star staff', perk: 'Freezes and slows enemies', skills: [['Ice Lance', 'Freezes one enemy.'], ['Thunder Field', 'Lightning stuns and slows everything around.'], ['Frozen Time', 'Time stops. Enemies freeze, then crawl.']], bless: 'Time Warp' },
  { id: 'swift', name: 'Swift', color: '#1fd6c2', weapon: 'Wind spear', perk: 'Each hit in a combo is stronger', skills: [['Gale Thrust', 'A thrust as fast as the wind adds three combo hits.'], ['Cyclone Spear', 'A whirlwind of spears around the target.'], ['Heaven Piercer', 'A giant spear drops from the clouds for a full combo.']], bless: 'Tailwind' },
  { id: 'hearty', name: 'Hearty', color: '#ff7fc4', weapon: 'Heart hammer', perk: 'Heals the whole team', skills: [['Heart Smash', 'A big hammer hit that heals whoever needs it most.'], ['Healing Carnival', 'Bouncing hammers hurt enemies and heal the team.'], ['Love Meteor', 'A giant heart falls from the sky and heals the team.']], bless: 'Healing Song' },
  { id: 'guard', name: 'Guard', color: '#ff4a2a', weapon: 'Titan axe', perk: 'Strikes back when hit', skills: [['Earth Splitter', 'The axe splits the ground and guards you.'], ['Magma Ring', 'Fire breaks out of the ground and guards the team.'], ["Titan's Wrath", "A titan's axe crushes and stuns everything."]], bless: 'Iron Revenge' },
  { id: 'mystic', name: 'Mystic', color: '#b06cff', weapon: 'Spirit tome', perk: 'Pets fight much harder', skills: [['Spirit Fox', 'A spirit fox bites, and every pet strikes with it.'], ['Soul Butterflies', 'Butterflies of light, and every pet strikes with them.'], ['Dragon Spirit', 'A dragon of souls, and every pet strikes hard.']], bless: 'Spirit Bond' }
]

export const packs = [
  { id: 'common', name: 'Common', count: 16, price: '100 coins', odds: 'One of 16, 6.25% each', color: '#3aa85f' },
  { id: 'rare', name: 'Rare', count: 12, price: '500 coins', odds: 'One of 12, 8.33% each', color: '#2f86e0' },
  { id: 'sr', name: 'SR', count: 10, price: '2,000 coins', odds: 'One of 10, 10% each', color: '#9355e6' },
  { id: 'ur', name: 'SSR', count: 8, price: '80 gems, ten for 720', odds: 'Rare 35%, SR 35%, SSR 30%. Ten draws hold at least one SSR', color: '#e98a12' },
  { id: 'divine', name: 'SSR+ Divine', count: 5, price: '100 gems, ten for 900', odds: 'Rare 49%, SR 35%, SSR 15%, Divine 1%. Draw 50 without a Divine is always a random Divine', color: '#d92c40' }
]
export const legends = [
  { id: 'angel', name: 'Seraph Aurelia', tier: 'Divine' }, { id: 'demon', name: 'Demon Malachar', tier: 'Divine' }, { id: 'drake', name: 'Dragon Sovereign', tier: 'Divine' }, { id: 'mecha', name: 'Omega Colossus', tier: 'Divine' }, { id: 'centaur', name: 'Celestial Centaur', tier: 'Divine' },
  { id: 'phoenix', name: 'Phoenix Empress', tier: 'SSR' }, { id: 'dragon', name: 'World Tree Dragon', tier: 'SSR' }, { id: 'kirin', name: 'Thunder Kirin', tier: 'SSR' }, { id: 'fox', name: 'Eclipse Fox', tier: 'SSR' }, { id: 'whale', name: 'Abyss Whale', tier: 'SSR' }, { id: 'serpent', name: 'Aurora Serpent', tier: 'SSR' }, { id: 'griffin', name: 'Starlight Griffin', tier: 'SSR' }, { id: 'mountain', name: 'Mountain Titan', tier: 'SSR' }
]
export const mounts = [
  { tier: 'Divine', count: 8, speed: 80, color: '#c51f35', pack: 'Divine pack: 100 gems, ten for 900. Rare 84%, SSR 15%, Divine 1%. Draw 50 without a Divine is always a random Divine.', note: '', list: [['Dawn Qilin', 'mount-DawnQilin'], ['Void Emperor', 'mount-VoidEmperor'], ['Solar Lion King', 'mount-SolarLionKing'], ['Galaxy Pegasus', 'mount-GalaxyPegasus'], ['Heavenly Gold Dragon', 'mount-HeavenlyGoldDragon'], ['Seraph Swan', 'mount-SeraphSwan'], ['Genesis Tortoise', 'mount-GenesisTortoise'], ['Astral Speeder', 'mount-AstralSpeeder']] },
  { tier: 'SSR', count: 10, speed: 60, color: '#a85a00', pack: 'SSR pack: 80 gems, ten for 720. Rare 70%, SSR 30%. Ten draws hold at least one SSR.', note: '', list: [['Nightmare Steed', 'mount-NightmareSteed'], ['Moonlit Ninetails', 'mount-MoonlitNinetails'], ['Glacier Dragon', 'mount-GlacierDragon'], ['Storm Tiger', 'mount-StormTiger'], ['Hellfire Hound', 'mount-HellfireHound'], ['Jade Cloud Dragon', 'mount-JadeCloudDragon'], ['Prism Unicorn', 'mount-PrismUnicorn'], ['Starlight Griffin', 'pet-griffin'], ['Thunder Kirin', 'pet-kirin'], ['Phoenix Empress', 'pet-phoenix']] },
  { tier: 'Rare', count: 15, speed: 40, color: '#2f6fd0', pack: 'Gold pack: 2,000 coins, ten for 18,000. Common 75%, Rare 25%.', note: 'Also in this group: Blossom Stag, Tidal Narwhal, Obsidian Wolf, Magma Ram and Storm Lynx.', list: [['Frost Elk', 'mount-FrostElk'], ['Snow Tiger', 'mount-SnowTiger'], ['Sunmane Lion', 'mount-SunmaneLion'], ['Jade Rhino', 'mount-JadeRhino'], ['Shadow Panther', 'mount-ShadowPanther'], ['Rose Unicorn', 'mount-RoseUnicorn'], ['Iron Warhorse', 'mount-IronWarhorse'], ['Royal Elephant', 'mount-RoyalElephant'], ['Crystal Tortoise', 'mount-CrystalTortoise'], ['Ember Salamander', 'mount-EmberSalamander']] },
  { tier: 'Common', count: 15, speed: 25, color: '#2b7f45', pack: 'Gold pack: 2,000 coins, ten for 18,000. Common 75%, Rare 25%.', note: '', list: [['Meadow Pony', 'mount-MeadowPony'], ['Dusty Donkey', 'mount-DustyDonkey'], ['Caravan Camel', 'mount-CaravanCamel'], ['Stripe Runner', 'mount-StripeRunner'], ['Forest Doe', 'mount-ForestDoe'], ['Cliff Goat', 'mount-CliffGoat'], ['Woolly Sheep', 'mount-WoollySheep'], ['Bristle Boar', 'mount-BristleBoar'], ['Clover Bull', 'mount-CloverBull'], ['Honey Bear', 'mount-HoneyBear'], ['Ink Panda', 'mount-InkPanda'], ['Mossy Tortoise', 'mount-MossyTortoise'], ['Timber Wolf', 'mount-TimberWolf'], ['Russet Fox', 'mount-RussetFox'], ['Sand Gecko', 'mount-SandGecko']] }
]
export const giants = [
  { id: 'MossgraveGiant', name: 'Mossgrave Giant', map: 1 }, { id: 'Elderhorn', name: 'Elderhorn', map: 2 }, { id: 'DuneTyrant', name: 'Dune Tyrant', map: 3 }, { id: 'Mirelord', name: 'Mirelord', map: 4 }, { id: 'GlacierMammoth', name: 'Glacier Mammoth', map: 5 }, { id: 'ReefKraken', name: 'Reef Kraken', map: 6 }, { id: 'CinderTitan', name: 'Cinder Titan', map: 7 }, { id: 'NightmareWyrm', name: 'Nightmare Wyrm', map: 8 }, { id: 'PrismBehemoth', name: 'Prism Behemoth', map: 9 }, { id: 'ThunderGoliath', name: 'Thunder Goliath', map: 10 }, { id: 'HeavensWarden', name: "Heaven's Warden", map: 11 }
]
export const book = [['250 kills', '+0.3% attack'], ['700 kills', '+0.6% attack'], ['1,000 kills', '+1% attack'], ['200 giants', '+3% critical chance']]

export const maps = [
  { name: 'Wildlands Isle', sub: 'Where every Master begins', boss: 'Old Mossback' }, { name: 'Blossom Valley', sub: 'Pink orchards and warm wind', boss: 'World Tree Dragon' }, { name: 'Amber Canyon', sub: 'Red mesas under a burning sun', boss: 'Mountain Titan' }, { name: 'Mistfen Swamp', sub: 'Giant mushrooms in green fog', boss: 'Eclipse Fox' },
  { name: 'Frostpeak Tundra', sub: 'Snowfields below the northern lights', boss: 'Aurora Serpent' }, { name: 'Azure Atoll', sub: 'A ring of islands on glass water', boss: 'Abyss Whale' }, { name: 'Ashen Caldera', sub: 'Rivers of fire and falling ash', boss: 'Phoenix Empress' }, { name: 'Moonlit Hollow', sub: 'A forest where night never ends', boss: 'Demon Malachar' },
  { name: 'Crystal Expanse', sub: 'Singing towers of living glass', boss: 'Omega Colossus' }, { name: 'Stormspire Highlands', sub: 'Cliffs that never stop thundering', boss: 'Thunder Kirin and Starlight Griffin' }, { name: 'Celestial Ruins', sub: 'The last map, above the clouds', boss: 'Seraph Aurelia and Celestial Centaur' }
].map((m, i) => ({ ...m, n: i + 1, level: `Level ${Math.max(1, i * 10)} to ${i * 10 + 10}` }))

export const features = [
  { group: 'Fight', items: [
    ['cards', 'Three pets at your side', 'Throw your cards and three pets jump out in front of you. Tanks, attackers, healers and mages each fight their own way.'],
    ['attack', 'Ten classes that fight too', 'Your Master has a weapon, three attack skills and a blessing for the team.'],
    ['auto', 'Auto quest and auto battle', 'Tap the quest and your Master walks there and fights. Take over any time with the stick.'],
    ['raid', 'World bosses', 'Everyone on the server fights one boss together, every day at noon and 9 PM Manila time.'],
    ['dungeon', 'Team dungeon', 'Two to four players, five waves, two runs a day.'],
    ['vault', 'Gear dungeon', 'Go in alone. Ten tiers, and the best place for Master equipment.'],
    ['portal', 'Gold portal', 'Five minutes, forty enemies in every wave, double gold. It costs gems, and the clock stops when you step out.'],
    ['tower', 'Tower of 1,000 floors', 'An elite every 5 floors, a boss every 10, a Divine every 100.'],
    ['duel', 'Live duels', 'Fight another Master with a similar rating.'],
    ['war', 'Guild war', 'Up to eight guilds, three crystals, fifteen minutes. Every day at 8 PM Manila time.'],
    ['honor', 'PK zones and medals', 'Risky regions on the higher maps. Win medals and climb the Gladiator ranks.'] ] },
  { group: 'Grow', items: [
    ['gear', 'Nine equipment slots', 'For your Master and for every pet. From +9 every upgrade adds a stronger aura and an extra bonus, up to the six blades of light at +13.'],
    ['evolve', 'Pet evolution', 'Collect stars and essence, then evolve a pet into a stronger form.'],
    ['book', 'Monster book', 'Every monster you defeat counts toward a bonus that lasts forever.'],
    ['wardrobe', 'Costumes with stats', 'Win them with medals or buy them with gems. Unlocked ones keep helping.'],
    ['mounts', 'Mounts', '48 of them, from a meadow pony to a dragon of gold. Saddle up anywhere outdoors.'],
    ['pass', 'Season pass', 'Four weeks of rewards for what you already do.'] ] },
  { group: 'Live', items: [
    ['garden', 'Garden', 'Eight crops that keep growing while you are away, and six recipes to brew.'],
    ['farm', 'Build a house', 'Find blueprints, gather materials and build a home others can visit.'],
    ['fish', 'Fishing', 'Forty-four fish across eleven maps, from common to legendary.'],
    ['market', 'Market and trading', 'No equipment is bound. Sell your +12 sword to everyone, or trade face to face with a double check.'],
    ['social', 'Party, guild and chat', 'Party up to four, grow a guild, talk to the world or whisper.'],
    ['daily', 'Daily gifts and missions', 'One gift a day. A missed day never resets your row.'] ] }
]
