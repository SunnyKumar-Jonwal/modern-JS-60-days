function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function reverse(str) {
  return str.split('').reverse().join('');
}

function truncate(str, maxLength) {
  if (str.length <= maxLength) {
    return str;
  }
  return str.slice(0, maxLength) + '...';
}

function isPalindrome(str) {
  const normalized = str.toLowerCase().replace(/ /g, '');
  return normalized === reverse(normalized);
}

module.exports = { capitalize, reverse, truncate, isPalindrome };
