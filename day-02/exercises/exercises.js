// Day 2 Exercises
// Fill in each TODO, then run: node day-02/exercises/exercises.js

// 1. Fix the syntax below so it runs without error, then call it.
function fixTheSyntax() {
  // TODO: fix this broken snippet (missing semicolon, stray brace) and
  // move the corrected code into this function body:
  //   const greeting = 'hi'
  //   console.log(greeting;
}

// 2. Write one line that is just an expression (value discarded), and one
// statement that stores that same expression's value in a variable and logs it.
function expressionVsStatement() {
  // TODO
}

// 3. Comment practice: below, add a single-line comment explaining what this
// line does, then wrap the two console.log lines after it in a multi-line
// comment so they don't run.
function commentPractice() {
  const total = 10 * 4; // TODO: replace this comment with your own explanation
  console.log('This should NOT print once commented out:', total);
  console.log('Neither should this one');
}

// 4. Case sensitivity bug hunt — fix the mismatch so this runs correctly.
function caseSensitivityBug() {
  // TODO: fix the casing mismatch below
  // const userName = 'Sam';
  // console.log(username);
}

// 5. Stretch: rewrite this broken return so it actually returns the object,
// and explain why in a comment.
function stretchAsiTrap() {
  // TODO: fix and explain
  // return
  // { value: 42 };
}

fixTheSyntax();
expressionVsStatement();
commentPractice();
caseSensitivityBug();
console.log('stretchAsiTrap():', stretchAsiTrap());
