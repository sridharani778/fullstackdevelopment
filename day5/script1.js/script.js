// function using rest operator
function sumAll(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}

// example arrays
const nums = [1, 2, 3];
const morenums = [4, 5];

// spread operator
const combined = [...nums, ...morenums];

console.log("Combined Array:", combined);
console.log("Sum:", sumAll(...combined));

// 2. Template literals
const name = "alice";

// template literals using backticks
const greeting = `hello, ${name} welcome to js`;

console.log(greeting);

//3.filter
//array of elements
const numbers=[1,2,5,67,89,]
const filter=numbers.filter(num => num > 10);
console.log(numbers);
console.log(filter);
//4.map
//map creates a new a array by applying a function to each element
const square=numbers.map(num => num**2);
console.log(square)

// forEach9no return value)
console.log("logging each number:"); 
numbers.forEach((num,index) => {
    console.log(`index ${index}: ${num}`);
} );
