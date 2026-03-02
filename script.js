// Taking References:-
const display = document.querySelector(".display");
const numberButtons = document.querySelectorAll(".numberButtons");
const operatorButtons = document.querySelectorAll(".operatorButtons");
const equal = document.querySelector(".equal");
const allClearButon = document.querySelector(".allClearButton");
const backspaceBtn = document.querySelector(".backspaceButton");

// Calculator Brain consists of three variables:-
let previousInput = "",
  currentInput = "",
  operator = "";

// INITIAL DISPLAY:-
display.innerHTML = "0";

// DISPLAY UPDATE:-
 const updateDisplay = () => {
  const prev = previousInput || "";
  const op = operator || "";
  const curr = currentInput || "";

  if (prev === "" && op === "" && curr === "") {
    display.innerHTML = "0";
  } else {
    display.innerHTML = `${prev} ${op} ${curr}`.trim();
  }
};

// Accessing numberButtons:-
numberButtons.forEach((buttons) => {
  buttons.addEventListener("click", () => {
    const number = buttons.innerHTML;

    // DECIMAL RESTRICTION
    if (number === "." && currentInput.includes(".")) {
      return;
    } else {
      currentInput += number;
      updateDisplay();
    }
  });
});

// Accessing operatorButtons:-
const unaryOperator = ["√", "sin", "cos", "tan", "log"];
operatorButtons.forEach((buttons) => {
  buttons.addEventListener("click", () => {
    const selectedOperator = buttons.dataset.operator;

    if (selectedOperator === "%") {
      if (currentInput !== "") {
        if (previousInput !== "") {
          // 7 + 10%
          currentInput = (
            (parseFloat(previousInput) * parseFloat(currentInput)) /
            100
          ).toString();
        } else {
          // 70%
          currentInput = (parseFloat(currentInput) / 100).toString();
        }
      }

      updateDisplay();
      return;
    }

    // OPERATOR REPLACEMENT LOGIC:-
    if (previousInput !== "" && currentInput === "") {
      if (unaryOperator.includes(selectedOperator)) {
        operator = `${operator} ${selectedOperator}`;
        updateDisplay();
        return;
      } else {
        operator = selectedOperator;
        updateDisplay();
        return;
      }
    }

    // CHAINING DESIGN LOGIC:-
    if (previousInput !== "" && currentInput !== "") {
      calculate();
      previousInput = currentInput;
    } else if (
      unaryOperator.includes(selectedOperator) &&
      currentInput !== ""
    ) {
      calculate();
      previousInput = currentInput;
    } else {
      // FIX: IF UNIARY OPEATOR ALREADY EXISTS:-
      if (unaryOperator.includes(operator) && currentInput !== "") {
        calculate();
        previousInput = currentInput;
      } else {
        previousInput = currentInput;
      }
    }
    operator = selectedOperator;
    currentInput = "";
    updateDisplay();
  });
});

// Calculation Logic:-
const calculate = () => {
  const previous = parseFloat(previousInput);
  const current = parseFloat(currentInput);
  let result;
  let unary = null;
  if (operator.includes("√")) unary = "√";
  else if (operator.includes("sin")) unary = "sin";
  else if (operator.includes("cos")) unary = "cos";
  else if (operator.includes("tan")) unary = "tan";
  else if (operator.includes("log")) unary = "log";

  const mainOperator = operator.split(" ")[0];

  switch (mainOperator) {
    case "+":
      if (unary === "√") {
        result = previous + Math.sqrt(current);
        break;
      } else if (unary === "sin") {
        result = previous + Math.sin(current);
        break;
      } else if (unary === "cos") {
        result = previous + Math.cos(current);
        break;
      } else if (unary === "tan") {
        result = previous + Math.tan(current);
        break;
      } else if (unary === "log") {
        result = previous + Math.log10(current);
        break;
      } else {
        result = previous + current;
        break;
      }

    case "-":
      if (unary === "√") {
        result = previous - Math.sqrt(current);
        break;
      } else if (unary === "sin") {
        result = previous - Math.sin(current);
        break;
      } else if (unary === "cos") {
        result = previous - Math.cos(current);
        break;
      } else if (unary === "tan") {
        result = previous - Math.tan(current);
        break;
      } else if (unary === "log") {
        result = previous - Math.log10(current);
        break;
      } else {
        result = previous - current;
        break;
      }

    case "*":
      if (unary === "√") {
        result = previous * Math.sqrt(current);
        break;
      } else if (unary === "sin") {
        result = previous * Math.sin(current);
        break;
      } else if (unary === "cos") {
        result = previous * Math.cos(current);
        break;
      } else if (unary === "tan") {
        result = previous * Math.tan(current);
        break;
      } else if (unary === "log") {
        result = previous * Math.log10(current);
        break;
      } else {
        result = previous * current;
        break;
      }

    case "/":
      if (unary === "√") {
        result = previous / Math.sqrt(current);
        break;
      } else if (unary === "sin") {
        result = previous / Math.sin(current);
        break;
      } else if (unary === "cos") {
        result = previous / Math.cos(current);
        break;
      } else if (unary === "tan") {
        result = previous / Math.tan(current);
        break;
      } else if (unary === "log") {
        result = previous / Math.log10(current);
        break;
      } else {
        result = previous / current;
        break;
      }

    case "√":
      if (previousInput !== "") {
        result = previous * Math.sqrt(current);
        break;
      } else {
        result = Math.sqrt(current);
        break;
      }

    case "sin":
      if (previousInput !== "") {
        result = previous * Math.sin(current);
        break;
      } else {
        result = Math.sin(current);
        break;
      }

    case "cos":
      if (previousInput !== "") {
        result = previous * Math.cos(current);
        break;
      } else {
        result = Math.cos(current);
        break;
      }

    case "tan":
      if (previousInput !== "") {
        result = previous * Math.tan(current);
        break;
      } else {
        result = Math.tan(current);
        break;
      }

    case "log":
      if (previousInput !== "") {
        result = previous * Math.log10(current);
        break;
      } else {
        result = Math.log10(current);
        break;
      }

    default:
      return;
  }
  console.log(result);
  currentInput = result.toString();
};

// EQUAL BUTTON LOGIC:-
equal.addEventListener("click", () => {
  if (
    (operator === "√" ||
      operator === "sin" ||
      operator === "cos" ||
      operator === "tan" ||
      operator === "log") &&
    currentInput !== ""
  ) {
    calculate();
    operator = "";
    previousInput = "";
    updateDisplay();
    return;
  } else {
    if (previousInput === "" || currentInput === "") {
      return;
    } else {
      calculate();
      previousInput = "";
      operator = "";
      updateDisplay();
      return;
    }
  }
});

// BACKSPACE BUTTON LOGIC:-
backspaceBtn.addEventListener("click", () => {
  if (currentInput) {
    currentInput = currentInput.slice(0, -1);
  } else if (operator) {
    if (operator.includes(" ")) {
      let parts = operator.split(" ").filter(Boolean);
      parts.pop();
      operator = parts.join(" ");
    } else {
      operator = "";
    }
  } else if (previousInput) {
    previousInput = previousInput.slice(0, -1);
  }

  updateDisplay();
});

// ALL CLEAR BUTTON LOGIC:-
allClearButon.addEventListener("click", () => {
  previousInput = "";
  operator = "";
  currentInput = "";
  updateDisplay();
});
