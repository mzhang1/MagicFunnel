import { useState } from 'react';
import { MULTI_COLOR_MAP } from '@/constants/multiColorMap';

export function useMultipleColors() {
    const [colors] = useState([]);

    return colors;
}
