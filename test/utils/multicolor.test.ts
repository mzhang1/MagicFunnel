import { Color } from '@/enums';
import { colorSort } from '@/utils/multicolor';

describe('colorSort expected behavior', () => {
    it('should sort colors in ascending order based on their enum value', () => {
        const colors = [Color.Blue, Color.White, Color.Black, Color.Green, Color.Red];
        colors.sort(colorSort);
        expect(colors).toEqual([Color.White, Color.Blue, Color.Black, Color.Red, Color.Green]);
    });
});
