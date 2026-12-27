import { useState } from 'react';

export function useMultipleColors() {
    const [colors] = useState([]);

    return colors;
}
