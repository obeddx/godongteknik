/**
 * Menghasilkan seluruh kombinasi dari beberapa grup nilai atribut.
 * groups: [{ attributeName, values: [{id, value}] }, ...]
 * Hasil: [[{attributeName, id, value}, ...], ...] (1 array per kombinasi)
 */
export function cartesianAttributeCombinations(groups) {
    const nonEmptyGroups = groups.filter((g) => g.values.length > 0);
    if (nonEmptyGroups.length === 0) return [];

    return nonEmptyGroups.reduce(
        (acc, group) => {
            const next = [];
            for (const combo of acc) {
                for (const val of group.values) {
                    next.push([...combo, { attributeName: group.attributeName, ...val }]);
                }
            }
            return next;
        },
        [[]]
    );
}
