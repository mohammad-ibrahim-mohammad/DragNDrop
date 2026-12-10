// value types

let x = 2;
let y = x;

y++;

console.log(x);
//  y and x are different values
//  x has it value and y have it value

let arr1 = [1, 2];
let arr2 = arr1;

arr2[0]++;

console.log(arr1[0]);

// arrays are referenced values
// arr1 and arr2 are referencing to the same object in memory
// so if we edit arr1 or arr2 we are editing  the same object in memory

let obj = { value: 10 };

let newObj = obj;

function increase(obj) {
  obj.value++;
}
increase(newObj);

console.log(obj.value);
// obj and newObj are referencing to the same object in memory
