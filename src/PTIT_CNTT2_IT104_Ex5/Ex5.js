"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function findFirstDivisibleBy2(arr) {
    return arr.find(item => item % 2 === 0);
}
console.log(findFirstDivisibleBy2([1, 3, 4, 5]));
console.log(findFirstDivisibleBy2([1, 3, 5]));
//# sourceMappingURL=Ex5.js.map