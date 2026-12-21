const nameInput = document.getElementById('studentName');
const greetButton = document.getElementById('greetButton');
const greetingMessage = document.getElementById('greetingMessage');

function greetStudent() {
    const name = nameInput.value.trim();

    if (name === '') {
        greetingMessage.textContent = 'Please enter your name.';
        nameInput.focus();
        return;
    }

    greetingMessage.textContent = `Hello, ${name}! Welcome to your webpage.`;
}

greetButton.addEventListener('click', greetStudent);
nameInput.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        greetStudent();
    }
});

const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');
const result = document.getElementById('result');

function calculate(operation) {
    const value1 = Number(num1Input.value);
    const value2 = Number(num2Input.value);

    if (num1Input.value.trim() === '' || num2Input.value.trim() === '') {
        result.textContent = 'Please enter both numbers.';
        return;
    }

    let answer;

    switch (operation) {
        case 'add':
            answer = value1 + value2;
            break;
        case 'subtract':
            answer = value1 - value2;
            break;
        case 'multiply':
            answer = value1 * value2;
            break;
        case 'divide':
            if (value2 === 0) {
                result.textContent = 'Cannot divide by zero.';
                return;
            }
            answer = value1 / value2;
            break;
        default:
            result.textContent = 'Invalid operation.';
            return;
    }

    result.textContent = `Result: ${Number.isInteger(answer) ? answer : answer.toFixed(2)}`;
}

document.getElementById('addButton').addEventListener('click', function() {
    calculate('add');
});
document.getElementById('subtractButton').addEventListener('click', function() {
    calculate('subtract');
});
document.getElementById('multiplyButton').addEventListener('click', function() {
    calculate('multiply');
});
document.getElementById('divideButton').addEventListener('click', function() {
    calculate('divide');
});

const changeColorButton = document.getElementById('changeColorButton');
const resetColorButton = document.getElementById('resetColorButton');
const colors = ['#e0f2fe', '#dcfce7', '#fef3c7', '#fce7f3', '#ede9fe'];
let colorIndex = 0;

changeColorButton.addEventListener('click', function() {
    document.body.style.backgroundColor = colors[colorIndex];
    colorIndex = (colorIndex + 1) % colors.length;
});

resetColorButton.addEventListener('click', function() {
    document.body.style.backgroundColor = '';
    colorIndex = 0;
});
