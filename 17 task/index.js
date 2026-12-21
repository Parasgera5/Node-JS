// listen for multiple types of user events (eg. login, logout, purchase, and profile update), tracks how many times each event is emitted. logs a summary of all events occurences when a special summary event is triggered.

const EventEmitter = require('events');

const emitter = new EventEmitter();

const eventCounts = {
    'user-login': 0,
    'user-logout': 0,
    'user-purchase': 0,
    'user-update': 0
}

emitter.on('user-login', (object) =>{
    eventCounts['user-login']++;
    console.log(`you are logged in: ${object.name}`);
})
emitter.on('user-logout', (object) =>{
    eventCounts['user-logout']++;
    console.log(`you are logged out: ${object.name}`);
})
emitter.on('user-purchase', (object) =>{
    eventCounts['user-purchase']++;
    console.log(`you have purchased: ${object.item}`);
})
emitter.on('user-update', (object) =>{
    eventCounts['user-update']++;
    console.log(`your name is update to: ${object.name}`);
})


emitter.emit('user-login', {name: 'anurag'});
emitter.emit('user-login', {name: 'toshan'});
emitter.emit('user-login', {name: 'sachin'});
emitter.emit('user-login', {name: 'karan'});
emitter.emit('user-logout', {name: 'anurag'});
emitter.emit('user-logout', {name: 'sachin'});
emitter.emit('user-logout', {name: 'toshan'});
emitter.emit('user-purchase', {item: 'laptop'});
emitter.emit('user-purchase', {item: 'LED'});
emitter.emit('user-update', {name: 'anurag kumar'});
emitter.emit('user-update', {name: 'shivam jha'});


console.log(`Event Summary: 
    User Login: ${eventCounts['user-login']}
    User Logout: ${eventCounts['user-logout']}
    User Purchase: ${eventCounts['user-purchase']}
    User Update: ${eventCounts['user-update']}
`);