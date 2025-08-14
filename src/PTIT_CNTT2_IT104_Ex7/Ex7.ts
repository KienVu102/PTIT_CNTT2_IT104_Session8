function flatten <T>(arr: T[][]): T[] {
    return arr.reduce((flat, current) => flat.concat(current), []);
}

const nestedArray = [[1, 2], [3, 4], [5, 6]];
const stringNestedArray = [['apple', 'banana'],['cherry'], ['date', 'elephant']];
console.log(flatten(nestedArray));
console.log(flatten(stringNestedArray));