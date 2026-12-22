import mod from './math.js'; // default exported function, can be accessed by any name as below modulo is used
import modulo from './math.js';
import {add, sub, mul, div} from './math.js'; // these are the named exported functions, should have same name as exported from file

// export default wala function
console.log(`The modulus is: ${mod(10, 3)}`);
console.log(`The modulus is: ${modulo(21, 20)}`);

// named export wale functions
console.log(`The sum is: ${add(2, 3)}`);
console.log(`The diff is: ${sub(2, 3)}`);
console.log(`The mul is: ${mul(2, 3)}`);
console.log(`The div is: ${div(2, 3)}`);


// named export can be accessed this way also
import * as math from './math.js'
console.log(`The sum is: ${math.add(2, 3)}`);
console.log(`The diff is: ${math.sub(2, 3)}`);
console.log(`The mul is: ${math.mul(2, 3)}`);
console.log(`The div is: ${math.div(2, 3)}`);