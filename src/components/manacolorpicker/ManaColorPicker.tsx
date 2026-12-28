import { type ReactElement } from 'react';
import useManaColors from '@/hooks/useManaColors';
import { Color } from "@/enums";
import { HashMap } from '@/utils/hashmap';
import '@/css/components/manacolorpicker.css';

import WhiteManaSymbol from '@images/mana/w.svg';
import BlueManaSymbol from '@images/mana/u.svg';
import BlackManaSymbol from '@images/mana/b.svg';
import RedManaSymbol from '@images/mana/r.svg';
import GreenManaSymbol from '@images/mana/g.svg';

let manaColorMap: Map<Color, string> = new Map();
manaColorMap.set(Color.White, WhiteManaSymbol);
manaColorMap.set(Color.Blue, BlueManaSymbol);
manaColorMap.set(Color.Black, BlackManaSymbol);
manaColorMap.set(Color.Red, RedManaSymbol);
manaColorMap.set(Color.Green, GreenManaSymbol);

export default function ManaColorPicker(){
    let colorToggle: Map<Color, boolean> = new Map([
        [Color.White, false],
        [Color.Blue, false],
        [Color.Black, false],
        [Color.Red, false],
        [Color.Green, false]
    ]);
    const [colorState, setUniqueColorState] = useManaColors(new HashMap(colorToggle));
    const handleColorChange: Function = (event: MouseEvent, color: Color) => {
        setUniqueColorState(color, !colorState.get(color));
    }

    const ColorSymbols: ReactElement[] = [];
    manaColorMap.forEach((urlLink, color) => {
        ColorSymbols.push(<img src={urlLink} onClick={(event) => handleColorChange(event, color)} />)
    });

    return <div className="h-10 flex flex-row gap-0.5">
        {ColorSymbols}
    </div>
}
