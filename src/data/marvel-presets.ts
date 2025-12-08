import { AppTab, Preset } from '../models/marvel-concept.model';
import { marvelHeroes, marvelVillains, marvelThemes } from './marvel-data';

const createPreset = (tab: AppTab, name: string, data: any, idSuffix: string): Preset => ({
  id: `sys_${tab}_${idSuffix}`,
  name,
  tab,
  data,
  isSystem: true
});

// --- Character Presets (20) ---
const charPresets: Preset[] = [
  createPreset(AppTab.Character, 'Symbiote Sorcerer', { characterInput: 'A version of Doctor Strange who bonded with the Venom symbiote instead of learning the mystic arts normally.' }, '01'),
  createPreset(AppTab.Character, 'Wakandan Iron Fist', { characterInput: 'A warrior from Wakanda who traveled to K\'un-Lun and became the Iron Fist, combining Vibranium tech with Chi.' }, '02'),
  createPreset(AppTab.Character, 'Steampunk Spider-Man', { characterInput: 'Peter Parker in a Victorian steampunk London, using steam-powered web-shooters and clockwork gadgets.' }, '03'),
  createPreset(AppTab.Character, 'Gamma Asgardian', { characterInput: 'An Asgardian warrior who was exposed to Gamma radiation, becoming a Hulk-like berserker with divine strength.' }, '04'),
  createPreset(AppTab.Character, 'Cyber-Vampire Hunter', { characterInput: 'Blade in the year 2099, hunting digital vampires in a cyberpunk Neo-New York.' }, '05'),
  createPreset(AppTab.Character, 'Mutant Detective', { characterInput: 'A noir-style private investigator with the mutant ability to see the past events of any room they enter.' }, '06'),
  createPreset(AppTab.Character, 'Cosmic Ghost Rider', { characterInput: 'Frank Castle endowed with both the Power Cosmic and the Spirit of Vengeance.' }, '07'),
  createPreset(AppTab.Character, 'Teenage Skrull Rebel', { characterInput: 'A young Skrull pacifist running from the Empire, trying to live a normal high school life on Earth.' }, '08'),
  createPreset(AppTab.Character, 'Hydra Defector', { characterInput: 'A super-soldier created by Hydra who broke programming and now fights to dismantle the organization.' }, '09'),
  createPreset(AppTab.Character, 'Quantum Speedster', { characterInput: 'A scientist trapped in a state of quantum flux, able to phase and teleport but unable to touch anything.' }, '10'),
  createPreset(AppTab.Character, 'Elemental Archer', { characterInput: 'An archer whose arrows are conjured from the elements (fire, ice, lightning) by an ancient artifact.' }, '11'),
  createPreset(AppTab.Character, 'Atlantean Cyborg', { characterInput: 'Namor with cybernetic enhancements after a battle with a surface world mech.' }, '12'),
  createPreset(AppTab.Character, 'Demon Hunter Stark', { characterInput: 'Tony Stark in a universe where technology failed, building armor from enchanted relics to fight demons.' }, '13'),
  createPreset(AppTab.Character, 'Zombie Containment Unit', { characterInput: 'A specialized heavily armored SHIELD agent immune to the zombie virus.' }, '14'),
  createPreset(AppTab.Character, 'Celestial Avatar', { characterInput: 'A human chosen by a Celestial to judge humanity, struggling with their cosmic directive.' }, '15'),
  createPreset(AppTab.Character, 'Wasteland Widow', { characterInput: 'Black Widow surviving in the "Old Man Logan" dystopian wasteland.' }, '16'),
  createPreset(AppTab.Character, 'Solar Powered Synth', { characterInput: 'A synthezoid like Vision but powered purely by solar radiation, getting weaker at night.' }, '17'),
  createPreset(AppTab.Character, 'Reality Glitch', { characterInput: 'A hero who realizes they are in a comic book and can manipulate the panel borders.' }, '18'),
  createPreset(AppTab.Character, 'Prehistoric Hulk', { characterInput: 'A caveman version of the Hulk in 1,000,000 BC fighting dinosaurs.' }, '19'),
  createPreset(AppTab.Character, 'Nano-Swarm', { characterInput: 'A collective consciousness composed of billions of nanobots forming a human shape.' }, '20'),
];

// --- Plot Presets (20) ---
const plotPresets: Preset[] = [
  createPreset(AppTab.Plot, 'Spidey vs Venom: Identity', { plotHeroInput: 'Spider-Man', plotVillainInput: 'Venom', plotThemeInput: 'Identity Crisis' }, '01'),
  createPreset(AppTab.Plot, 'Cap vs Red Skull: Legacy', { plotHeroInput: 'Captain America', plotVillainInput: 'Red Skull', plotThemeInput: 'Family Legacy' }, '02'),
  createPreset(AppTab.Plot, 'X-Men vs Magneto: Ideology', { plotHeroInput: 'Cyclops', plotVillainInput: 'Magneto', plotThemeInput: 'Power vs. Responsibility' }, '03'),
  createPreset(AppTab.Plot, 'Thor vs Loki: Redemption', { plotHeroInput: 'Thor', plotVillainInput: 'Loki', plotThemeInput: 'Redemption' }, '04'),
  createPreset(AppTab.Plot, 'Hulk vs General Ross: Nature', { plotHeroInput: 'Hulk', plotVillainInput: 'Ultron', plotThemeInput: 'Technology vs. Nature' }, '05'),
  createPreset(AppTab.Plot, 'Strange vs Dormammu: Horror', { plotHeroInput: 'Doctor Strange', plotVillainInput: 'Galactus', plotThemeInput: 'Cosmic Horror' }, '06'),
  createPreset(AppTab.Plot, 'Panther vs Killmonger: Throne', { plotHeroInput: 'Black Panther', plotVillainInput: 'Killmonger', plotThemeInput: 'Political Intrigue' }, '07'),
  createPreset(AppTab.Plot, 'Widow vs Taskmaster: Past', { plotHeroInput: 'Black Widow', plotVillainInput: 'Baron Zemo', plotThemeInput: 'Revenge' }, '08'),
  createPreset(AppTab.Plot, 'Guardians vs Thanos: Chaos', { plotHeroInput: 'Star-Lord', plotVillainInput: 'Thanos', plotThemeInput: 'Multiversal Chaos' }, '09'),
  createPreset(AppTab.Plot, 'Daredevil vs Kingpin: Law', { plotHeroInput: 'Daredevil', plotVillainInput: 'Kingpin', plotThemeInput: 'Sacrifice' }, '10'),
  createPreset(AppTab.Plot, 'Wolverine vs Sabretooth: Hunt', { plotHeroInput: 'Wolverine', plotVillainInput: 'Apocalypse', plotThemeInput: 'Revenge' }, '11'),
  createPreset(AppTab.Plot, 'Marvel vs Skrulls: Trust', { plotHeroInput: 'Captain Marvel', plotVillainInput: 'Green Goblin', plotThemeInput: 'Secret Invasion' }, '12'),
  createPreset(AppTab.Plot, 'Moon Knight vs Himself', { plotHeroInput: 'Moon Knight', plotVillainInput: 'Mysterio', plotThemeInput: 'Identity Crisis' }, '13'),
  createPreset(AppTab.Plot, 'Fantastic 4 vs Doom', { plotHeroInput: 'Iron Man', plotVillainInput: 'Doctor Doom', plotThemeInput: 'Technology vs. Nature' }, '14'),
  createPreset(AppTab.Plot, 'Deadpool vs Carnage', { plotHeroInput: 'Deadpool', plotVillainInput: 'Venom', plotThemeInput: 'Team Dynamics' }, '15'),
  createPreset(AppTab.Plot, 'Ant-Man vs Kang', { plotHeroInput: 'Iron Man', plotVillainInput: 'Kang the Conqueror', plotThemeInput: 'Multiversal Chaos' }, '16'),
  createPreset(AppTab.Plot, 'Blade vs Dracula', { plotHeroInput: 'Wolverine', plotVillainInput: 'Green Goblin', plotThemeInput: 'Cosmic Horror' }, '17'),
  createPreset(AppTab.Plot, 'Miles vs Prowler', { plotHeroInput: 'Spider-Man', plotVillainInput: 'Vulture', plotThemeInput: 'Coming of Age' }, '18'),
  createPreset(AppTab.Plot, 'Vision vs Ultron', { plotHeroInput: 'Iron Man', plotVillainInput: 'Ultron', plotThemeInput: 'Family Legacy' }, '19'),
  createPreset(AppTab.Plot, 'Scarlet Witch vs Agony', { plotHeroInput: 'Scarlet Witch', plotVillainInput: 'Hela', plotThemeInput: 'Sacrifice' }, '20'),
];

// --- Style Presets (20) ---
const stylePresets: Preset[] = [
  createPreset(AppTab.Style, 'Jack Kirby Krackle', { styleInput: 'Classic 1960s Jack Kirby style, bold lines, cosmic energy dots (Kirby Krackle), dynamic foreshortening, vibrant primary colors.' }, '01'),
  createPreset(AppTab.Style, 'Frank Miller Noir', { styleInput: 'High contrast black and white, heavy shadows, gritty texture, red splashes for emphasis, Frank Miller Sin City aesthetic.' }, '02'),
  createPreset(AppTab.Style, 'Into the Spider-Verse', { styleInput: 'Modern animated fusion, chromatic aberration, halftone dots, frame rate variation, graffiti aesthetic, neon colors.' }, '03'),
  createPreset(AppTab.Style, '90s X-Men Cartoon', { styleInput: '1990s Saturday Morning Cartoon style, bright flat colors, heavy outlines, cel-shaded, Jim Lee inspired character designs.' }, '04'),
  createPreset(AppTab.Style, 'Alex Ross Photorealism', { styleInput: 'Hyper-realistic painted style, gouache texture, dramatic lighting, heroic proportions, golden age feel.' }, '05'),
  createPreset(AppTab.Style, 'MCU Concept Art', { styleInput: 'Modern cinematic concept art, digital painting, photobashing, high detail, realistic textures, atmospheric lighting.' }, '06'),
  createPreset(AppTab.Style, 'Mike Mignola Gothic', { styleInput: 'Blocky shadows, simplified angular shapes, muted earth tones, gothic horror atmosphere, Hellboy aesthetic.' }, '07'),
  createPreset(AppTab.Style, 'Moebius Sci-Fi', { styleInput: 'Clean fine lines, flat pastel colors, surreal landscapes, intricate details, European sci-fi comic aesthetic.' }, '08'),
  createPreset(AppTab.Style, '8-Bit Retro Game', { styleInput: 'Pixel art style, limited color palette, NES era graphics, dithering, sprite-based character designs.' }, '09'),
  createPreset(AppTab.Style, 'Japanese Manga', { styleInput: 'Black and white manga style, speed lines, screentones, expressive eyes, dynamic action layouts.' }, '10'),
  createPreset(AppTab.Style, 'Watercolor Dream', { styleInput: 'Soft watercolor textures, bleeding edges, pastel colors, dreamlike atmosphere, loose linework.' }, '11'),
  createPreset(AppTab.Style, 'Neon Cyberpunk', { styleInput: 'Futuristic cyberpunk, heavy neon blues and pinks, rainy atmosphere, holographic UI elements, chrome surfaces.' }, '12'),
  createPreset(AppTab.Style, 'Paper Cutout', { styleInput: 'Stop-motion paper cutout aesthetic, depth of field, textured paper grain, drop shadows, craft feel.' }, '13'),
  createPreset(AppTab.Style, 'Graffiti Street Art', { styleInput: 'Spray paint texture, stencil art, drip effects, bold urban typography, vibrant street colors.' }, '14'),
  createPreset(AppTab.Style, 'Vintage Propaganda', { styleInput: '1940s war propaganda poster style, limited palette, bold typography, patriotic themes, distressed paper texture.' }, '15'),
  createPreset(AppTab.Style, 'Synthwave 80s', { styleInput: 'Retro 80s synthwave, grid horizons, sunset gradients, wireframe vectors, VHS glitch effects.' }, '16'),
  createPreset(AppTab.Style, 'Ukiyo-e Woodblock', { styleInput: 'Traditional Japanese woodblock print style, thick outlines, flat perspective, nature motifs, textured paper.' }, '17'),
  createPreset(AppTab.Style, 'Trash Polka Tattoo', { styleInput: 'Chaotic composition, black and red ink, collage elements, brush strokes, typographic overlays.' }, '18'),
  createPreset(AppTab.Style, 'Claymation Horror', { styleInput: 'Dark claymation style, tactile textures, uncanny valley character designs, spooky lighting.' }, '19'),
  createPreset(AppTab.Style, 'Blueprint Technical', { styleInput: 'Technical schematic look, blue background, white lines, cross-sections, data readouts, wireframe models.' }, '20'),
];

// --- Intel Presets (15) ---
const intelPresets: Preset[] = [
  createPreset(AppTab.Intel, 'Target: Doom', { intelInput: 'Doctor Doom' }, '01'),
  createPreset(AppTab.Intel, 'Target: Thanos', { intelInput: 'Thanos' }, '02'),
  createPreset(AppTab.Intel, 'Target: Magneto', { intelInput: 'Magneto' }, '03'),
  createPreset(AppTab.Intel, 'Target: Loki', { intelInput: 'Loki' }, '04'),
  createPreset(AppTab.Intel, 'Target: Red Skull', { intelInput: 'Red Skull' }, '05'),
  createPreset(AppTab.Intel, 'Target: Ultron', { intelInput: 'Ultron' }, '06'),
  createPreset(AppTab.Intel, 'Target: Kang', { intelInput: 'Kang the Conqueror' }, '07'),
  createPreset(AppTab.Intel, 'Target: Galactus', { intelInput: 'Galactus' }, '08'),
  createPreset(AppTab.Intel, 'Target: Kingpin', { intelInput: 'Kingpin' }, '09'),
  createPreset(AppTab.Intel, 'Target: Venom', { intelInput: 'Venom' }, '10'),
  createPreset(AppTab.Intel, 'Target: Green Goblin', { intelInput: 'Green Goblin' }, '11'),
  createPreset(AppTab.Intel, 'Target: Apocalypse', { intelInput: 'Apocalypse' }, '12'),
  createPreset(AppTab.Intel, 'Target: Mysterio', { intelInput: 'Mysterio' }, '13'),
  createPreset(AppTab.Intel, 'Target: Taskmaster', { intelInput: 'Taskmaster' }, '14'),
  createPreset(AppTab.Intel, 'Target: Mephisto', { intelInput: 'Mephisto' }, '15'),
];

// --- Concept Art Presets (15) ---
const artPresets: Preset[] = [
  createPreset(AppTab.ConceptArt, 'Hero Shot: Iron Man', { conceptArtInput: 'Iron Man flying through a futuristic city skyline at sunset, repulsor blasts glowing.' }, '01'),
  createPreset(AppTab.ConceptArt, 'Villain Lair: Doom', { conceptArtInput: 'Interior of Doctor Doom\'s castle in Latveria, throne room, stone walls, green banners, magical energy.' }, '02'),
  createPreset(AppTab.ConceptArt, 'Team Battle: Avengers', { conceptArtInput: 'The Avengers assembled fighting a horde of Chitauri aliens in New York.' }, '03'),
  createPreset(AppTab.ConceptArt, 'Cosmic Landscape', { conceptArtInput: 'The surface of a strange alien planet in the Quantum Realm, psychedelic colors, floating rocks.' }, '04'),
  createPreset(AppTab.ConceptArt, 'Character Design: Spidey', { conceptArtInput: 'Full body character design sheet for a futuristic Cyberpunk Spider-Man, front, side, back views.' }, '05'),
  createPreset(AppTab.ConceptArt, 'Vehicle: Quinjet', { conceptArtInput: 'Detailed schematic style concept art of a SHIELD Quinjet in a hangar.' }, '06'),
  createPreset(AppTab.ConceptArt, 'Action: Hulk Smash', { conceptArtInput: 'The Hulk smashing a tank in a desert environment, dust and debris flying everywhere.' }, '07'),
  createPreset(AppTab.ConceptArt, 'Portrait: Thor', { conceptArtInput: 'Close up dramatic portrait of Thor summoning lightning, rain pouring down, eyes glowing blue.' }, '08'),
  createPreset(AppTab.ConceptArt, 'Environment: Wakanda', { conceptArtInput: 'Wide shot of the Golden City of Wakanda, merging traditional African architecture with futuristic tech.' }, '09'),
  createPreset(AppTab.ConceptArt, 'Weapon: Cap\'s Shield', { conceptArtInput: 'Close up of Captain America\'s shield, battle damaged, scratched paint, metallic texture.' }, '10'),
  createPreset(AppTab.ConceptArt, 'Magic: Strange', { conceptArtInput: 'Doctor Strange casting a mandala spell, orange sparks, geometric patterns in the air.' }, '11'),
  createPreset(AppTab.ConceptArt, 'Suit Up: Iron Man', { conceptArtInput: 'Tony Stark stepping into the Iron Man armor, mechanical parts assembling around him.' }, '12'),
  createPreset(AppTab.ConceptArt, 'Symbiote Takeover', { conceptArtInput: 'Venom symbiote slowly covering a terrified host, black goo tendrils.' }, '13'),
  createPreset(AppTab.ConceptArt, 'Speed: Quicksilver', { conceptArtInput: 'Quicksilver running, motion blur, time standing still around him, blue trail.' }, '14'),
  createPreset(AppTab.ConceptArt, 'Space: Milano', { conceptArtInput: 'The Guardians of the Galaxy ship Milano drifting near a colorful nebula.' }, '15'),
];

// --- Comic Strip Presets (10) ---
const comicPresets: Preset[] = [
  createPreset(AppTab.ComicStrip, 'Spidey Pizza Delivery', { comicStripInput: 'Spider-Man trying to deliver a pizza while fighting the Vulture.', comicStripPanels: 3, comicStripStyle: 'Classic Kirby' }, '01'),
  createPreset(AppTab.ComicStrip, 'Hulk in a China Shop', { comicStripInput: 'Bruce Banner trying to stay calm in a fragile antique shop.', comicStripPanels: 3, comicStripStyle: 'Modern Digital' }, '02'),
  createPreset(AppTab.ComicStrip, 'Deadpool Break 4th Wall', { comicStripInput: 'Deadpool realizing he is in a generated comic strip and talking to the user.', comicStripPanels: 4, comicStripStyle: 'Modern Digital' }, '03'),
  createPreset(AppTab.ComicStrip, 'Cap vs Hydra Elevator', { comicStripInput: 'Captain America realizing everyone in the elevator is a Hydra agent.', comicStripPanels: 4, comicStripStyle: 'Noir' }, '04'),
  createPreset(AppTab.ComicStrip, 'Thor Coffee', { comicStripInput: 'Thor trying modern earth coffee for the first time and smashing the mug.', comicStripPanels: 3, comicStripStyle: 'Classic Kirby' }, '05'),
  createPreset(AppTab.ComicStrip, 'Groot Conversation', { comicStripInput: 'Rocket trying to explain a complex plan, Groot just says "I am Groot".', comicStripPanels: 3, comicStripStyle: 'Modern Digital' }, '06'),
  createPreset(AppTab.ComicStrip, 'Stark Tech Fail', { comicStripInput: 'Tony Stark showing off a new gadget that immediately malfunctions.', comicStripPanels: 3, comicStripStyle: 'Modern Digital' }, '07'),
  createPreset(AppTab.ComicStrip, 'Wolverine Snikt', { comicStripInput: 'Wolverine trying to slice a turkey for thanksgiving with his claws.', comicStripPanels: 3, comicStripStyle: 'Classic Kirby' }, '08'),
  createPreset(AppTab.ComicStrip, 'Daredevil Radar', { comicStripInput: 'Visualizing how Daredevil "sees" a fight in a dark hallway.', comicStripPanels: 4, comicStripStyle: 'Noir' }, '09'),
  createPreset(AppTab.ComicStrip, 'Thanos Snap', { comicStripInput: 'Thanos snapping his fingers, but nothing happens because he forgot the battery.', comicStripPanels: 3, comicStripStyle: 'Classic Kirby' }, '10'),
];

// --- Video Shot Presets (10) ---
const videoPresets: Preset[] = [
  createPreset(AppTab.VideoShot, 'Iron Man Landing', { videoShotInput: 'Iron Man performs a superhero landing, ground cracks, dust rises.', videoFormat: 'video/mp4' }, '01'),
  createPreset(AppTab.VideoShot, 'Cap Shield Throw', { videoShotInput: 'Captain America throws shield, it ricochets off three walls and returns.', videoFormat: 'video/mp4' }, '02'),
  createPreset(AppTab.VideoShot, 'Thor Lightning', { videoShotInput: 'Thor raises Mjolnir, lightning strikes it, eyes glow white.', videoFormat: 'video/mp4' }, '03'),
  createPreset(AppTab.VideoShot, 'Spidey Swing', { videoShotInput: 'First person view of Spider-Man swinging through NYC canyons.', videoFormat: 'video/mp4' }, '04'),
  createPreset(AppTab.VideoShot, 'Hulk Roar', { videoShotInput: 'Hulk roars at camera, saliva flying, muscles flexing.', videoFormat: 'video/mp4' }, '05'),
  createPreset(AppTab.VideoShot, 'Strange Portal', { videoShotInput: 'Doctor Strange opens a sparking orange portal, snowy mountains visible inside.', videoFormat: 'video/mp4' }, '06'),
  createPreset(AppTab.VideoShot, 'Quicksilver Run', { videoShotInput: 'Everything in slow motion except Quicksilver moving at normal speed.', videoFormat: 'video/mp4' }, '07'),
  createPreset(AppTab.VideoShot, 'Ant-Man Shrink', { videoShotInput: 'Ant-Man shrinking down instantly, camera follows him into the grass.', videoFormat: 'video/mp4' }, '08'),
  createPreset(AppTab.VideoShot, 'Wolverine Claws', { videoShotInput: 'Close up of Wolverine\'s fists, adamantium claws snikt out slowly.', videoFormat: 'video/mp4' }, '09'),
  createPreset(AppTab.VideoShot, 'Thanos Portal', { videoShotInput: 'Thanos steps out of a space portal, Infinity Gauntlet glowing.', videoFormat: 'video/mp4' }, '10'),
];

export const ALL_PRESETS: Preset[] = [
  ...charPresets,
  ...plotPresets,
  ...stylePresets,
  ...intelPresets,
  ...artPresets,
  ...comicPresets,
  ...videoPresets
];
