const EventEmitter = require('events');

class MyCustomEmitter extends EventEmitter {
    greet(name) {
        this.emit('greet', name);
    }
}

const myCustomEmitter = new MyCustomEmitter(); 

myCustomEmitter.on('greet', (input) => {
    console.log(`Hello ${input}`);
});

myCustomEmitter.greet("Nishutha");
