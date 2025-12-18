const lodash = require('lodash');

const names = ['nishutha', 'jhon', 'mick', 'alex', 'bob'];

const capitalizedNames = lodash.map(names, lodash.capitalize);

console.log(capitalizedNames);
