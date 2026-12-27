import { useState } from 'react';
import { Color } from '@/enums';

export function useMultipleColors() {
    const colorMap = new Map();
    colorMap.set([Color.White, Color.Blue], 'Azorius');
    colorMap.set([Color.Blue, Color.Black], 'Dimir');
    colorMap.set([Color.Black, Color.Red], 'Rakdos');
    colorMap.set([Color.Red, Color.Green], 'Gruul');
    colorMap.set([Color.Green, Color.White], 'Selesnya');
    colorMap.set([Color.White, Color.Black], 'Orzhov');
    colorMap.set([Color.Blue, Color.Red], 'Izzet');
    colorMap.set([Color.Black, Color.Green], 'Golgari');
    colorMap.set([Color.Red, Color.White], 'Boros');
    colorMap.set([Color.Green, Color.Blue], 'Simic');
    colorMap.set([Color.White, Color.Blue, Color.Black], 'Esper');
    colorMap.set([Color.Blue, Color.Black, Color.Red], 'Grixis');
    colorMap.set([Color.Black, Color.Red, Color.Green], 'Jund');
    colorMap.set([Color.Red, Color.Green, Color.White], 'Naya');
    colorMap.set([Color.Green, Color.White, Color.Blue], 'Bant');
    colorMap.set([Color.White, Color.Black, Color.Green], 'Abzan');
    colorMap.set([Color.Blue, Color.Red, Color.White], 'Jeskai');
    colorMap.set([Color.Black, Color.Green, Color.Blue], 'Sultai');
    colorMap.set([Color.Red, Color.White, Color.Black], 'Mardu');
    colorMap.set([Color.Green, Color.Blue, Color.Red], 'Temur');
    colorMap.set([Color.White, Color.Blue, Color.Black, Color.Red], 'Glint-Eye');
    colorMap.set([Color.Blue, Color.Black, Color.Red, Color.Green], 'Dune');
    colorMap.set([Color.Black, Color.Red, Color.Green, Color.White], 'Witch-Maw');
    colorMap.set([Color.Red, Color.Green, Color.White, Color.Blue], 'Yore-Tiller');
    colorMap.set([Color.Green, Color.White, Color.Blue, Color.Black], 'Ink-Treader');
    colorMap.set([Color.White, Color.Blue, Color.Black, Color.Red, Color.Green], 'Five-Color');

    const [colors] = useState([]);

    return colors;
}
