function countRuns(bits: string): { bit: string; count: number }[] {

    const result: { bit: string; count: number }[] = [];

    if (bits.length === 0) {
        return [];
    }

    let currentBit = bits[0];
    let count = 1;

    for (let i = 1; i < bits.length; i++) {
        if (bits[i] === currentBit) {
            count += 1;
        }else {
            result.push({ bit: currentBit, count });
            currentBit = bits[i];
            count = 1;
        }
    }
    result.push({ bit: currentBit, count });

    return result;
}
export { countRuns };
console.log(countRuns(''));