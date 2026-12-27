import { useState } from 'react';
import { Color } from '@/enums';

export function useMultipleColors() {
    const colorMap = new Map();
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

    const [colors] = useState([]);

    return colors;
}
