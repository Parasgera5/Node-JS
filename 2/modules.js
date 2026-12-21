// Node - All about modules

// self contained code unit
// 1. each file in nodejs is treated as a seperate module
// 2. variables, functions, or objects defined in one module are not accessible in another module unless they are explicitly exported and imported.

// encapsulation
// nodejs uses the commonjs module system (module.exports and require) to encapsulate code and manage dependencies between modules. This allows developers to create modular and reusable code, as well as avoid naming conflicts and maintain a clear separation of concerns. Each module has its own scope, meaning that variables and functions defined within a module are not accessible outside of that module unless they are explicitly exported. This encapsulation helps to keep the code organized and maintainable, especially in larger applications with many modules.
// ensure the code in one file does not pollute or interfere with the global scope.
// this makes your code modular, maintainable, and easier to debug.

// what exactly a module is?
// a module in nodejs represents a file containing code that is self-contained, reusable, and encapsulated.
// node js uses the common js module system.
// this module system came before ES modules was introduced in js. that's why its syntax is different from es modules.
// modules in nodejs are created by defining seperate files for different functionalities.
// you must export anything you want to make accessible to other modules.