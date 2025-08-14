"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function flatten(arr) {
    return arr.reduce((flat, current) => flat.concat(current), []);
}
const nestedArray = [[1, 2], [3, 4], [5, 6]];
const stringNestedArray = [['apple', 'banana'], ['cherry'], ['date', 'elephant']];
console.log(flatten(nestedArray));
console.log(flatten(stringNestedArray));
//# sourceMappingURL=Ex7.js.map