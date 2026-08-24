// Statements: each line below is a complete instruction.
console.log('Statement 1');
console.log('Statement 2');

// An expression produces a value; a statement can use that value.
const sum = 2 + 2; // "2 + 2" is the expression, the whole line is the statement
console.log('Sum expression result:', sum);

/*
  This is a multi-line comment.
  Useful for temporarily disabling a block of code
  or writing longer explanations.
*/

{
  // A block groups statements together with { }.
  const insideBlock = 'only visible inside this block';
  console.log(insideBlock);
}

// Demonstrating the ASI trap (as a comment, since the broken version
// would silently return undefined — see README "Common Gotchas"):
function brokenReturn() {
  return; // ASI inserts a semicolon here if the object were on the next line
}
function fixedReturn() {
  return { value: 42 }; // value stays on the same line as `return`
}

console.log('brokenReturn():', brokenReturn());
console.log('fixedReturn():', fixedReturn());
