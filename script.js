const titleInput = document.getElementById("title");
const contentInput = document.getElementById("content");
const postList = document.getElementById("postList");

let posts = JSON.parse(localStorage.getItem("posts")) || [];

function savePosts() {
    localStorage.setItem("posts", JSON.stringify(posts));
}

function renderPosts() {
    postList.innerHTML = "";
    posts.forEach((post, index) => {
        const div = document.createElement("div");
        div.className = "post";

        div.innerHTML = `
      <h3>${post.title}</h3>
      <p>${post.content}</p>
      <button class="delete-btn" onclick="deletePost(${index})">Delete</button>
    `;

        postList.appendChild(div);
    });
}

function addPost() {
    if (titleInput.value.trim() === "" || contentInput.value.trim() === "") return;

    posts.unshift({
        title: titleInput.value,
        content: contentInput.value
    });

    titleInput.value = "";
    contentInput.value = "";

    savePosts();
    renderPosts();
}

function deletePost(index) {
    posts.splice(index, 1);
    savePosts();
    renderPosts();
}

renderPosts();
