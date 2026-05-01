document.addEventListener('DOMContentLoaded', () => {
  const postForm = document.getElementById('post-form');
  const postsContainer = document.getElementById('posts-container');
  postForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const title = document.getElementById('post-title').value;
      const content = document.getElementById('post-content').value;
      const tags = document.getElementById('post-tags').value;

      console.log("Title:", title);
      console.log("Content:", content);
      console.log("Tags:", tags);
      postForm.reset();
  });
  const samplePosts = [
      { title: "Sample Post 1", content: "This is the content of sample post 1", tags: ["tag1", "tag2"] },
      { title: "Sample Post 2", content: "This is the content of sample post 2", tags: ["tag3", "tag4"] },
      { title: "Sample Post 3", content: "This is the content of sample post 3", tags: ["tag5", "tag6"] }
  ];

  samplePosts.forEach(post => {
      const postCard = document.createElement('div');
      postCard.classList.add('post');
      postCard.innerHTML = `
          <h3>${post.title}</h3>
          <p>${post.content}</p>
          <p><strong>Tags:</strong> ${post.tags.join(', ')}</p>
      `;
      postsContainer.appendChild(postCard);
});
});
