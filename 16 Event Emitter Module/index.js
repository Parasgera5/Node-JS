const EventEmitter = require('events'); // EventEmitter is a class, that's why it is camelcase.

const emitter = new EventEmitter(); // Create an instance of EventEmitter class

emitter.on('greet', () => {
    console.log('Hello, welcome to the Event Emitter module!');
})

emitter.on('greet', () => {
    console.log('This is another listener for the greet event.');
})

emitter.on('farewell', () => {
    console.log('Goodbye, see you next time!');
})

emitter.emit('greet'); // Trigger the 'greet' event, which will call the registered listener and log the message to the console.

emitter.emit('farewell'); // Trigger the 'farewell' event, which will call the registered listener and log the message to the console.



emitter.on('sayHello', (name) => {
    console.log(`Hello, ${name}!`);
})
emitter.emit('sayHello', 'sachin');
emitter.emit('sayHello', 'karan');
emitter.emit('sayHello', 'jai kumar');
emitter.emit('sayHello', 'anurag');

emitter.on('sayHello', (name, profession) => {
    console.log(`Hello, ${name}! You are a ${profession}.`);
})
emitter.emit('sayHello', 'sachin', 'engineer');
emitter.emit('sayHello', 'karan', 'stock broker');
emitter.emit('sayHello', 'jai kumar', 'data scientist');
emitter.emit('sayHello', 'anurag', 'Developer');

emitter.on('sayHello', (object) => {
    console.log(`Hello, ${object.name}! You are a ${object.profession}.`);
})
emitter.emit('sayHello', {name: 'anurag', profession: 'Developer and Engineer'});
emitter.emit('sayHello', {name: 'anurag', profession: 'Developer and Engineer'});



emitter.on('howAreYou', (object) => {
    console.log(`Hello, ${object.name}! how are you and what is your ${object.connection}'s name.`);
})
emitter.emit('howAreYou', {name: 'anurag', connection: 'girlfriend'});
emitter.emit('howAreYou', {name: 'anurag', connection: 'mother'});
