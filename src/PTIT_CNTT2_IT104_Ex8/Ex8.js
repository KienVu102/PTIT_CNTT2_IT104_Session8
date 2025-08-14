"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function partialUpdate(obj, updates) {
    return { ...obj, ...updates };
}
const result1 = partialUpdate({ name: 'Alice', age: 30, job: 'Developer' }, { age: 31 });
console.log(result1);
const result2 = partialUpdate({ name: 'Alice', age: 30, job: 'Developer' }, { name: 'Bob', job: 'Designer' });
console.log(result2);
//# sourceMappingURL=Ex8.js.map