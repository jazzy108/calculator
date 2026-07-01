const display = document.getElementById("display");

function append(value) {
    const restrictedOperators = ["+", "-", "*"];
    const lastChar = display.value.slice(-1);

    // Prevent +, -, and * from being pressed twice in a row
    if (
        restrictedOperators.includes(value) &&
        restrictedOperators.includes(lastChar)
    ) {
        return;
    }

    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    if (display.value === "") return;

    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";

        setTimeout(() => {
            display.value = "";
        }, 1000);
    }
}

// Keyboard Support
document.addEventListener("keydown", function (e) {
    const key = e.key;

    if (
        !isNaN(key) ||
        key === "." ||
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/"
    ) {
        append(key);
    }

    if (key === "Enter") {
        e.preventDefault();
        calculate();
    }

    if (key === "Backspace") {
        deleteLast();
    }

    if (key === "Escape") {
        clearDisplay();
    }
})