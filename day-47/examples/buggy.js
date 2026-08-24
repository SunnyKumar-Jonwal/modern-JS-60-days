// A deliberately buggy function — use DevTools to find the bug before
// reading examples/README-bug-explained.md.
// Open examples/index.html, DevTools open (F12), check the console.

function findMax(numbers) {
  let max = 0; // <-- looks reasonable, but is it always safe?
  // eslint-disable-next-line no-debugger -- intentional teaching aid for this lesson
  debugger; // execution pauses here if DevTools is open — step through below
  for (const n of numbers) {
    if (n > max) {
      max = n;
    }
  }
  return max;
}

const positiveNumbers = [3, 7, 2, 9, 4];
console.log('findMax(positiveNumbers):', findMax(positiveNumbers)); // looks fine...

const allNegative = [-5, -2, -8, -1];
console.log('findMax(allNegative):', findMax(allNegative)); // ...but watch this one

document.getElementById('output').textContent =
  `findMax(allNegative) returned ${findMax(allNegative)} — is that actually the max?`;
