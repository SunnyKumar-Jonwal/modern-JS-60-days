// Day 24 Solutions
// Open solutions/index.html in a browser, click around, check the console (F12).

function observeBubbling() {
  document.getElementById('outer').addEventListener('click', () => {
    console.log('outer listener fired');
  });
  document.getElementById('inner').addEventListener('click', () => {
    console.log('inner listener fired');
  });
  document.getElementById('btn').addEventListener('click', () => {
    console.log('btn listener fired');
  });
}

function stopItWithPropagation() {
  document.getElementById('inner').addEventListener('click', (event) => {
    event.stopPropagation();
    console.log('inner (with stopPropagation) fired — outer will NOT fire now');
  });
}

function delegatedListClicks() {
  const itemList = document.getElementById('itemList');
  itemList.addEventListener('click', (event) => {
    if (event.target.matches('li')) {
      console.log('delegated click on:', event.target.textContent);
    }
  });
}

function addItemDynamically() {
  const itemList = document.getElementById('itemList');
  document.getElementById('addItem').addEventListener('click', () => {
    const newItem = document.createElement('li');
    newItem.textContent = `Item ${itemList.children.length + 1}`;
    itemList.appendChild(newItem);
  });
}

function delegatedDelete() {
  const deleteList = document.getElementById('deleteList');
  deleteList.addEventListener('click', (event) => {
    if (event.target.matches('.delete')) {
      event.target.closest('li').remove();
    }
  });
}

observeBubbling();
stopItWithPropagation();
delegatedListClicks();
addItemDynamically();
delegatedDelete();
