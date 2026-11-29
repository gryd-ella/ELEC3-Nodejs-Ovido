// Name: Mariella Ovido
// Section: IV-BSIT C
// Activity: N2 - Modular Calculator

const operations = require('./operations');
const formatter = require('./formatter');

// Built-in module
const os = require('os');

console.log("================================");
console.log("Student: Mariella Ovido");
console.log("Section: IV-BSIT C");
console.log("Platform:", os.platform());
console.log("================================");

const operation = process.argv[2];
const num1 = Number(process.argv[3]);
const num2 = Number(process.argv[4]);

if (!operation || isNaN(num1) || isNaN(num2)) {
    console.log("Usage: node index.js <operation> <num1> <num2>");
    process.exit();
}

let result;

switch (operation.toLowerCase()) {
    case "add":
        result = operations.add(num1, num2);
        console.log(formatter.formatResult(num1, num2, "+", result));
        break;

    case "subtract":
        result = operations.subtract(num1, num2);
        console.log(formatter.formatResult(num1, num2, "-", result));
        break;

    case "multiply":
        result = operations.multiply(num1, num2);
        console.log(formatter.formatResult(num1, num2, "*", result));
        break;

    case "divide":
        result = operations.divide(num1, num2);

        if (typeof result === "string") {
            console.log(result);
        } else {
            console.log(formatter.formatResult(num1, num2, "/", result));
        }
        break;

    case "average":
        result = operations.average(num1, num2);
        console.log(`Average of ${num1} and ${num2} = ${result}`);
        break;

    default:
        console.log(
            "Error: Unknown operation. Use add, subtract, multiply, divide, or average."
        );
}
