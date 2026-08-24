const { capitalize, reverse, truncate, isPalindrome } = require('./stringUtils');

test('capitalize uppercases the first letter', () => {
  expect(capitalize('hello')).toBe('Hello');
});

test('capitalize leaves an already-capitalized string unchanged', () => {
  expect(capitalize('World')).toBe('World');
});

test('reverse reverses a string', () => {
  expect(reverse('hello')).toBe('olleh');
});

test('reverse of a palindrome-shaped word', () => {
  expect(reverse('level')).toBe('level');
});

test('truncate cuts a long string and appends ...', () => {
  expect(truncate('Hello World', 5)).toBe('Hello...');
});

test('truncate leaves a short string unchanged, no ... appended', () => {
  expect(truncate('Hi', 5)).toBe('Hi');
});

test('isPalindrome recognizes a simple palindrome', () => {
  expect(isPalindrome('level')).toBe(true);
});

test('isPalindrome is case-insensitive and ignores spaces', () => {
  expect(isPalindrome('A man a plan a canal Panama')).toBe(true);
});

test('isPalindrome returns false for a non-palindrome', () => {
  expect(isPalindrome('hello')).toBe(false);
});

// 5. Stretch: an edge-case test
test('capitalize handles an empty string without crashing', () => {
  expect(capitalize('')).toBe('');
});
