const path = require("path");

console.log(path.basename(__filename)); // index.js

console.log(path.dirname(__filename)); // C:/Users/Aristoteles/Desktop/barber/src

console.log(path.extname(__filename)); // .js

console.log(path.parse(__filename)); // { root: 'C:/', dir: 'C:/Users/Aristoteles/Desktop/barber/src', base: 'index.js', ext: '.js', name: 'index' }

console.log(path.join(__dirname, "test")); // C:/Users/Aristoteles/Desktop/barber/src/test
