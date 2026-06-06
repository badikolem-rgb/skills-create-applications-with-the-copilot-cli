Node.js CLI Calculator

This CLI calculator implements the four basic arithmetic operations shown in the provided image:

- addition (+)
- subtraction (-)
- multiplication (×)
- division (÷)

Usage

- Positional: node src/calculator.js add 2 3
- Symbol: node src/calculator.js + 2 3
- Expression: node src/calculator.js "2 + 3"

Exit codes

- 0: success
- 2: error (invalid input, divide by zero, etc.)

The calculator intentionally supports only simple binary operations (one operator and two numeric operands).