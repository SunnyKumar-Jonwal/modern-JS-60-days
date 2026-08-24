// Day 38 Exercises
// Open exercises/index.html (needs internet access), check the page and console (F12).

const statusEl = document.getElementById('status');
const postList = document.getElementById('postList');

// 1 & 2. async/await fetch + render, with a loading state
async function loadPosts() {
  // TODO: set status to 'Loading...', fetch
  // https://jsonplaceholder.typicode.com/posts?_limit=5, render each post's
  // title as an <li> in #postList, clear status when done
}

// 3. Error state
async function loadWithError() {
  // TODO: fetch a bad URL, catch the failure, show a friendly message in #status
}

// 4. POST a value
async function createPost() {
  // TODO: POST to https://jsonplaceholder.typicode.com/posts with a JSON
  // body containing a title, log the response
}

// 5. Stretch: response.ok check
async function checkNotFound() {
  // TODO: fetch https://jsonplaceholder.typicode.com/posts/99999,
  // check response.ok, show an error state in #status if false
}

loadPosts();
loadWithError();
createPost();
checkNotFound();
