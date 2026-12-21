// console.log(Window)
// in nodejs there is no document and window, as node js runs outside browser and it does not deal with dom or browser-specific api's. instead it has a global object. It's the equivalent of window in the browser but designed for a server-side environment.
console.log(global)
global.console.log("subscribe");

// node ka kaam - server se deal karna
// js ka kaam - browser se deal karna

// globalThis - new feature introduced in ES11 (2020) that provides a standard way to access global object in any js environment.
// why is it useful?
// consistent access - earlier, accessing global object varied depending on the environment.
// 1. browser: window
// 2. nodejs: global
// 3. web workers: self
// 4. other env's: might have their own global objects.


// globalThis - works in both node env and browser env. It provides a unified way to access the global object regardless of the environment. This is especially useful for writing cross-platform code that can run in different JavaScript environments without needing to check which global object to use.
globalThis.console.log("subscribe to globalThis");
globalThis.console.log(module); // module is a built-in object in nodejs that represents the current module. It provides information about the module and allows you to manage its exports and imports. Each file in a nodejs application is treated as a separate module, and the module object is automatically created for each module. It contains properties like id, filename, loaded, parent, children, and exports. The exports property is used to define what a module exposes to other modules when it is imported using require().

console.log(globalThis.module); // there is no module in browser, so it will return undefined in browser environment. But in nodejs, it will return the module object.

// module - it is only related to common js
// node - it is all about module
// react - it is all about component

Built in modules in node js
1. os - provides operating system-related utility methods and properties.
2. path - provides utilities for working with file and directory paths.
3. fs - provides an API for interacting with the file system in a manner closely modeled around standard POSIX functions. reading and writing in files
4. http - creating http server

console.log("-------------------------------------------------------");


console.log(globalThis.process);

