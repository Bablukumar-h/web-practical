function calculate(operator) {
    const value1 = document.getElementById("num1").value;
    const value2 = document.getElementById("num2").value;
    const output = document.getElementById("result");

    // Check that both boxes are filled
    if (value1 === "" || value2 === "") {
        output.textContent = "Please enter both numbers.";
        return;
    }

    // Input values are text, so convert them to numbers
    const a = Number(value1);
    const b = Number(value2);
    let result;

    if (operator === "+") {
        result = a + b;
    } else if (operator === "-") {
        result = a - b;
    } else if (operator === "*") {
        result = a * b;
    } else {
        if (b === 0) {
            output.textContent = "Cannot divide by zero.";
            return;
        }
        result = a / b;
    }

    // Trim long decimals, e.g. 0.1 + 0.2 shows 0.3
    output.textContent = "Result: " + Number(result.toPrecision(12));
}
