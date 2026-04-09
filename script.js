// async function to fetch posts
async function getPosts() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    const data = await response.json();

    const postsDiv = document.getElementById('posts');
    postsDiv.innerHTML = "Loading...";

    postsDiv.innerHTML = "";

    data.sort(() => 0.5 - Math.random()).slice(0, 10).forEach(post => {
      const postElement = document.createElement('div');

      postElement.innerHTML = `
        <h3>${post.title}</h3>
        <p>${post.body}</p>
        <hr>
      `;

      postsDiv.appendChild(postElement);
    });

  } catch (error) {
    document.getElementById('posts').innerHTML = "Failed to load posts.";
    console.error("Error fetching posts:", error);
  }
}
