// Day 25 Solutions
// Open solutions/index.html, fill in the form, submit it, check the console (F12).

const form = document.getElementById('myForm');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  console.log('form submitted');

  const username = document.getElementById('username').value;
  console.log('username (direct read):', username);

  const subscribed = document.getElementById('subscribe').checked;
  const checkedPlan = document.querySelector('input[name="plan"]:checked');
  console.log('subscribed (direct read):', subscribed, '| plan (direct read):', checkedPlan.value);

  const data = new FormData(form);
  console.log('username (FormData):', data.get('username'));
  console.log('subscribe (FormData):', data.get('subscribe'));
  console.log('plan (FormData):', data.get('plan'));

  form.reset();
  console.log('form reset');
});
