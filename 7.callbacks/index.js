const fs = require('fs');

function person(name, callbackFn) {
    console.log("Fetching person details...");

    setTimeout(() => {
        console.log(`Hello ${name}`);
        callbackFn();
    }, 1000);
}

function address() {
    console.log("India");
}

// person callback
person("Nishutha", address);

// file callbacks (WRITE → READ)
console.log("Starting file write...");

fs.writeFile('input.txt', 'Learning Node.js callbacks', (err) => {
    if (err) {
        console.error('Error writing file:', err);
        return;
    }

    console.log("File write completed");

    fs.readFile('input.txt', 'utf8', (err, data) => {
        if (err) {
            console.error('Error reading file:', err);
            return;
        }

        console.log("File read completed");
        console.log(data);
    });
});

console.log("This line runs before callbacks");
