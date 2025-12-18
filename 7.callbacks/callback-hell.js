const fs = require('fs');
const path = require('path');


const inputPath = path.join(__dirname, 'input.txt');
const outputPath = path.join(__dirname, 'output.txt');

fs.readFile(inputPath, 'utf8', (err, data) => {
    if (err) {
        console.error("Error reading input file:", err);
        return;
    }

    if (!data) {
        console.log("Input file is empty");
        return;
    }

    const modifiedFileData = data.toUpperCase();

    fs.writeFile(outputPath, modifiedFileData, (err) => {
        if (err) {
            console.error("Error writing output file:", err);
            return;
        }

        console.log('Data written to output.txt');

        fs.readFile(outputPath, 'utf8', (err, newData) => {
            if (err) {
                console.error("Error reading output file:", err);
                return;
            }

            console.log("Output file content:");
            console.log(newData);
        });
    });
});
