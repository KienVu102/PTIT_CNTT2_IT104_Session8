function mergeObjects<T, U>(obj1: T, obj2: U): T & U {
    return { ...obj1, ...obj2 };
}

const objA = { name: "Alice", age: 25 };
const objB = { address: "Hanoi", phone: "123456789" };
const merged = mergeObjects(objA, objB);
console.log(merged); 
