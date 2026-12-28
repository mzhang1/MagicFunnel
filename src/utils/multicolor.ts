import { Color } from '@/enums';

const colorMap: Map<Color[], string> = new Map();
colorMap.set([Color.White, Color.Blue], 'Azorius');
colorMap.set([Color.White, Color.Black], 'Orzhov');
colorMap.set([Color.Blue, Color.Black], 'Dimir');
colorMap.set([Color.Blue, Color.Red], 'Izzet');
colorMap.set([Color.Black, Color.Red], 'Rakdos');
colorMap.set([Color.Black, Color.Green], 'Golgari');
colorMap.set([Color.Red, Color.Green], 'Gruul');
colorMap.set([Color.Red, Color.White], 'Boros');
colorMap.set([Color.Green, Color.White], 'Selesnya');
colorMap.set([Color.Green, Color.Blue], 'Simic');

colorMap.set([Color.White, Color.Blue, Color.Black], 'Esper');
colorMap.set([Color.White, Color.Blue, Color.Red], 'Jeskai');
colorMap.set([Color.White, Color.Black, Color.Red], 'Mardu');
colorMap.set([Color.White, Color.Black, Color.Green], 'Abzan');
colorMap.set([Color.White, Color.Red, Color.Green], 'Naya');
colorMap.set([Color.Blue, Color.Black, Color.Red], 'Grixis');
colorMap.set([Color.Blue, Color.Black, Color.Green], 'Sultai');
colorMap.set([Color.Blue, Color.Red, Color.Green], 'Temur');
colorMap.set([Color.Black, Color.Red, Color.Green], 'Jund');
colorMap.set([Color.Red, Color.Green, Color.White], 'Naya');

colorMap.set([Color.White, Color.Blue, Color.Black, Color.Red], 'Glint-Eye');
colorMap.set([Color.White, Color.Blue, Color.Black, Color.Green], 'Ink-Treader');
colorMap.set([Color.White, Color.Blue, Color.Red, Color.Green], 'Yore-Tiller');
colorMap.set([Color.White, Color.Black, Color.Red, Color.Green], 'Witch-Maw');
colorMap.set([Color.Blue, Color.Black, Color.Red, Color.Green], 'Dune');

colorMap.set([
    Color.White,
    Color.Blue,
    Color.Black,
    Color.Red,
    Color.Green
], 'Five-Color');

/**
 * Sorts the colors in ascending order based on their enum value
 * This is intended to be used with the Array.sort() method
 * 
 * @param a Color enum value
 * @param b Color enum value
 * @returns A negative number if a < b, zero if a === b, positive number if a > b
 */
const colorSort = (a: Color, b: Color): number => {
    return a - b;
}

export {
    colorMap,
    colorSort
}
