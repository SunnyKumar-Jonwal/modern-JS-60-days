// Day 24 Exercises
// Open exercises/index.html in a browser, click around, check the console (F12).

function observeBubbling() {
  // TODO: click listeners on #outer, #inner, #btn, each logging their own id
}

function stopItWithPropagation() {
  // TODO: add event.stopPropagation() to the #inner listener (you may need
  // to redo this as its own listener) and observe #outer no longer fires
}

function delegatedListClicks() {
  // TODO: ONE listener on #itemList, log event.target.textContent when an
  // <li> is clicked
}

function addItemDynamically() {
  // TODO: on #addItem click, append a new <li> to #itemList — the listener
  // from delegatedListClicks should already cover it
}

function delegatedDelete() {
  // TODO: ONE listener on #deleteList that removes the parent <li> when a
  // .delete button inside it is clicked
}

observeBubbling();
stopItWithPropagation();
delegatedListClicks();
addItemDynamically();
delegatedDelete();
