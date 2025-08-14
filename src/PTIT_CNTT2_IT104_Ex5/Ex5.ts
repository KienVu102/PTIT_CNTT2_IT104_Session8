function findFirstDivisibleBy2<T extends number>(arr: T[]): T | undefined {
    return arr.find(item => item % 2 === 0);
}

console.log(findFirstDivisibleBy2([1, 3, 4, 5])); 
console.log(findFirstDivisibleBy2([1, 3, 5]));    

