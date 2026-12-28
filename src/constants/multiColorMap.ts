import { Color } from '@/enums';

const MULTI_COLOR_MAP: Map<Color[], string> = new Map();
MULTI_COLOR_MAP.set([Color.White, Color.Blue], 'Azorius');
MULTI_COLOR_MAP.set([Color.White, Color.Black], 'Orzhov');
MULTI_COLOR_MAP.set([Color.Blue, Color.Black], 'Dimir');
MULTI_COLOR_MAP.set([Color.Blue, Color.Red], 'Izzet');
MULTI_COLOR_MAP.set([Color.Black, Color.Red], 'Rakdos');
MULTI_COLOR_MAP.set([Color.Black, Color.Green], 'Golgari');
MULTI_COLOR_MAP.set([Color.Red, Color.Green], 'Gruul');
MULTI_COLOR_MAP.set([Color.Red, Color.White], 'Boros');
MULTI_COLOR_MAP.set([Color.Green, Color.White], 'Selesnya');
MULTI_COLOR_MAP.set([Color.Green, Color.Blue], 'Simic');

MULTI_COLOR_MAP.set([Color.White, Color.Blue, Color.Black], 'Esper');
MULTI_COLOR_MAP.set([Color.White, Color.Blue, Color.Red], 'Jeskai');
MULTI_COLOR_MAP.set([Color.White, Color.Black, Color.Red], 'Mardu');
MULTI_COLOR_MAP.set([Color.White, Color.Black, Color.Green], 'Abzan');
MULTI_COLOR_MAP.set([Color.White, Color.Red, Color.Green], 'Naya');
MULTI_COLOR_MAP.set([Color.Blue, Color.Black, Color.Red], 'Grixis');
MULTI_COLOR_MAP.set([Color.Blue, Color.Black, Color.Green], 'Sultai');
MULTI_COLOR_MAP.set([Color.Blue, Color.Red, Color.Green], 'Temur');
MULTI_COLOR_MAP.set([Color.Black, Color.Red, Color.Green], 'Jund');
MULTI_COLOR_MAP.set([Color.Red, Color.Green, Color.White], 'Naya');

MULTI_COLOR_MAP.set([Color.White, Color.Blue, Color.Black, Color.Red], 'Glint-Eye');
MULTI_COLOR_MAP.set([Color.White, Color.Blue, Color.Black, Color.Green], 'Ink-Treader');
MULTI_COLOR_MAP.set([Color.White, Color.Blue, Color.Red, Color.Green], 'Yore-Tiller');
MULTI_COLOR_MAP.set([Color.White, Color.Black, Color.Red, Color.Green], 'Witch-Maw');
MULTI_COLOR_MAP.set([Color.Blue, Color.Black, Color.Red, Color.Green], 'Dune');

MULTI_COLOR_MAP.set([
    Color.White,
    Color.Blue,
    Color.Black,
    Color.Red,
    Color.Green
], 'Five-Color');

export {
    MULTI_COLOR_MAP
}
