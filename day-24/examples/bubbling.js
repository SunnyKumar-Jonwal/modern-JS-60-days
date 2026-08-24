// Bubbling, stopPropagation, and event delegation
// Open examples/index.html, click around, then check the console (F12).

document.getElementById('outer').addEventListener('click', () => {
  console.log('outer listener fired');
});
document.getElementById('inner').addEventListener('click', () => {
  console.log('inner listener fired');
});
document.getElementById('btn').addEventListener('click', () => {
  console.log('btn listener fired');
});
// Clicking #btn logs: btn, then inner, then outer (bubbling order).

// Event delegation: ONE listener on the parent handles all current AND
// future <li> children.
const itemList = document.getElementById('itemList');
itemList.addEventListener('click', (event) => {
  if (event.target.matches('li')) {
    console.log('delegated click on:', event.target.textContent);
  }
});

document.getElementById('addItem').addEventListener('click', () => {
  const newItem = document.createElement('li');
  newItem.textContent = `Item ${itemList.children.length + 1}`;
  itemList.appendChild(newItem);
  console.log('added a new item — the delegated listener already covers it');
});
