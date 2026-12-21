// const add = require('./math.js');
// console.log(`The sum is ${add(2, 3)}`);

// this is common js ka tarika



// const {add, mul} = require('./math.js');
// console.log(`The sum is ${add(2, 3)}`);
// console.log(`The product is ${mul(2, 3)}`);

// const {add,  sub, div, mul, pi} = require('./math.js');
// const {add,  mul, sub, div, pipi} = require('./math.js'); // this pipi will not work because math.js mein we used named exports and if we dont use that name here to import or reuire that we will not be able to use that. matlab jo waha se pass kiya hai wahi yaha catch karna hai.
// const {add,  mul, sub, div, pi} = require('./math.js');
// console.log(`The sum is: ${add(2, 3)}`);
// console.log(`The product is: ${mul(2, 3)}`);
// console.log(`The division is: ${div(2, 3)}`);
// console.log(`The difference is: ${sub(2, 3)}`);
// console.log(`The value of pi is: ${pi}`);


const math = require('./math.js');
console.log(`The sum is: ${math.add(2, 3)}`);
console.log(`The product is: ${math.mul(2, 3)}`);
console.log(`The division is: ${math.div(2, 3)}`);
console.log(`The difference is: ${math.sub(2, 3)}`);
console.log(`The value of pi is: ${math.pi}`);
