const add = (a, b) => {
    return a + b;
}
// module.exports = add;

const sub = (a, b) => {
    return a - b;
}
const div = (a, b) => {
    return a / b;
}
const mul = (a, b) => {
    return a * b;
}

// module.exports.add = add;
// module.exports.mul = mul;

const pi = 3.14;

module.exports = {add, sub, div, mul, pi}; // this is the same as module.exports = {add: add, sub: sub, div: div, mul: mul} but in short form. This is called object shorthand property notation. It is a feature of ES6 that allows you to create objects with properties that have the same name as the variables being assigned to them. In this case, the properties add, sub, div, and mul are assigned the values of the corresponding functions with the same names. This makes the code more concise and easier to read.