"use strict";
// Stack
// Register
// Register is NOT part of the stack
// Pop the topmost item from the stack, operates on it, then
//   stores the result in the register

// Ex: MULT operatoration
//  Removes the top value from the stack,
//    Multiplies it by the register value
//    Then stores the result back in the register
//  Stack: [3, 6, 4] (4 is the topmost)
//  Register: 7
//  Mult: mutates the stack -> [3, 6]
//  The 4 was removed, multiply by register (7)
//  Becomes 28, so resgister is now 28
//  Mult again:
//    Stack -> [3]
//    Value Removed -> 6
//    Register -> 168 (28 * 6 = 168)

// P:
//  Input: Commands, reprsentated by a string, with each command
//      separated by a space
//  Output: A number (the register believe). Can log multiple outputs in one
//  Commands:
//    n: place a value 'n' in the register, do not modify stack
//    PUSH: Push the 'register' value onto the stack, leave the value in the register
//    'ADD': Pop a value from the stack, add it to the register, storing the result in register
//    'SUB': Pop a value from the stack, subtract it from the register, store it in 'register'
// Requirements:
//  Function needs to have the following commands:
//  'n'
//  'PUSH' -
//  'ADD' -
//  'SUB' -
//  'MULT' -
//  'DIV'
//  'REMAINDER'
//  'POP'
//  PRINT'
//  All operations are integer operations
//  May assume all arguments are valid
//  Initialize the stack, register values to [] and 0 respectively

// E:

// D:
//  Split the string by a space to get an array
//  array.forEach(for each command, do the appropiate thing)
// A:
//  1. Create 'stack' variable and assign it to an empty array
//  2. Create a 'register variable and assign it to 0
//  3. Split the argStr by spaces, assign it to 'commands'
//  4. Iterate through commands, comparing the string to certain
//    tokens, do the appropiate thing

const minilang = function(commands) {
  const stack = [];
  let register = 0;
  commands = commands.split(' ');
  let poppedValue;

  commands.forEach(command => {
    if (command === 'PUSH') {
      stack.push(register);
    } else if (command === 'ADD') {
      poppedValue = stack.pop();
      register += poppedValue;
    } else if (command === 'SUB') {
      poppedValue = stack.pop();
      register -= poppedValue;
    } else if (command === 'MULT') {
      poppedValue = stack.pop();
      register *= poppedValue;
    } else if (command === 'DIV') {
      register = Math.floor(register / stack.pop());
    } else if (command === 'REMAINDER') {
      register = Math.floor(register % stack.pop());
    } else if (command === 'POP') {
      poppedValue = stack.pop();
      register = poppedValue;
    } else if (command === 'PRINT') {
      console.log(register);
    } else {
      register = parseInt(command, 10);
    }
  });
};

// register: 2.33
// stack: []
// Value: 3

minilang('3 PUSH PUSH 7 DIV MULT PRINT'); // GETTING 7, ERROR
// // 6


// minilang('PRINT');
// // 0

// minilang('5 PUSH 3 MULT PRINT');
// // 15

// minilang('5 PRINT PUSH 3 PRINT ADD PRINT');
// 5
// 3
// 8

// minilang('5 PUSH POP PRINT');
// // 5

// minilang('3 PUSH 4 PUSH 5 PUSH PRINT ADD PRINT POP PRINT ADD PRINT');
// // 5
// // 10
// // 4
// // 7


// minilang('4 PUSH PUSH 7 REMAINDER MULT PRINT');
// // 12

// minilang('-3 PUSH 5 SUB PRINT');
// // 8

// minilang('6 PUSH');
// (nothing is printed because the `program` argument has no `PRINT` commands)