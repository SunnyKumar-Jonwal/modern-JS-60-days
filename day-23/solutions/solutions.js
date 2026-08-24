// Day 23 Solutions
// Open solutions/index.html in a browser, interact with it, check the console (F12).

function clickCounter() {
  let clicks = 0;
  const button = document.getElementById('clickMe');
  const clickCount = document.getElementById('clickCount');
  button.addEventListener('click', () => {
    clicks += 1;
    clickCount.textContent = `Clicks: ${clicks}`;
  });
}

function liveInputEcho() {
  const textInput = document.getElementById('textInput');
  const echo = document.getElementById('echo');
  textInput.addEventListener('input', (event) => {
    echo.textContent = `You typed: ${event.target.value}`;
  });
}

function eventTargetDemo() {
  const buttonGroup = document.getElementById('buttonGroup');
  buttonGroup.addEventListener('click', (event) => {
    console.log('clicked button:', event.target.textContent);
  });
}

function removeListenerDemo() {
  const removableBtn = document.getElementById('removableBtn');
  function handleClick() {
    console.log('removableBtn clicked — removing this listener now');
    removableBtn.removeEventListener('click', handleClick);
  }
  removableBtn.addEventListener('click', handleClick);
}

function keydownLogger() {
  document.addEventListener('keydown', (event) => {
    console.log('keydown:', event.key);
  });
}

clickCounter();
liveInputEcho();
eventTargetDemo();
removeListenerDemo();
keydownLogger();
