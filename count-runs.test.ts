import { expect, test } from 'vitest';
import { countRuns } from './count-runs';

test('counts consecutive bits in input order', () => {
    expect(countRuns('111001')).toEqual([
        { bit: '1', count: 3 },
        { bit: '0', count: 2 },
        { bit: '1', count: 1 },
    ]);
});
test('returns array with single object for identical bits', () => {
    expect(countRuns('0000')).toEqual([{ bit: '0', count: 4 }]);
});
test('returns array of objects for alternating bits', () => {
    expect(countRuns('1010')).toEqual([{ bit: '1', count: 1 }, { bit: '0', count: 1 }, { bit: '1', count: 1 }, { bit: '0', count: 1 }]);
});
test('returns array with single object for single bit', () => {
    expect(countRuns('1')).toEqual([{ bit: '1', count: 1 }]);
});
test('returns empty array for empty input', () => {
    expect(countRuns('')).toEqual([]);
});