// Login
const loginForm = document.getElementById("loginForm");
const loginScreen = document.getElementById("loginScreen");
const mainContent = document.getElementById("mainContent");
const userDisplay = document.getElementById("userDisplay");
const logoutBtn = document.getElementById("logoutBtn");

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const nick = document.getElementById("nick").value.trim();

    if (nick === "") return;

    localStorage.setItem("user", nick);
    userDisplay.textContent = nick;

    loginScreen.style.display = "none";
    mainContent.style.display = "block";
    logoutBtn.style.display = "inline-block";
});

// Logout
logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("user");
    window.location.reload();
});

// Restaurar login
window.onload = () => {
    const user = localStorage.getItem("user");
    if (user) {
        userDisplay.textContent = user;
        loginScreen.style.display = "none";
        mainContent.style.display = "block";
        logoutBtn.style.display = "inline-block";
    }
};

// Sistema de Posts
const postsContainer = document.getElementById("postsContainer");
const theoryForm = document.getElementById("theoryForm");

let posts = JSON.parse(localStorage.getItem("posts")) || [];

function savePosts() {
    localStorage.setItem("posts", JSON.stringify(posts));
}

function renderPosts() {
    postsContainer.innerHTML = "";

    posts.forEach((post, index) => {

        const postElement = document.createElement("div");
        postElement.className = "post";
        postElement.innerHTML = `
            <div class="vote">
                <button onclick="upvote(${index})">▲</button>
                <span>${post.votes}</span>
                <button onclick="downvote(${index})">▼</button>
            </div>

            <div class="post-content">
                <h3>${post.title}</h3>
                <small>por ${post.author}</small>
                <p>${post.content}</p>

                <div class="comment-section">
                    <input type="text" placeholder="Comente..." id="comment-${index}">
                    <button onclick="addComment(${index})">Enviar</button>
                </div>

                <div class="comments">
                    ${post.comments.map(c => `<p>${c}</p>`).join("")}
                </div>
            </div>
        `;

        postsContainer.appendChild(postElement);
    });
}

renderPosts();

theoryForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = document.getElementById("title").value.trim();
    const content = document.getElementById("content").value.trim();
    const user = localStorage.getItem("user");

    if (!title || !content || !user) return;

    posts.unshift({
        title,
        content,
        author: user,
        votes: 0,
        comments: []
    });

    savePosts();
    renderPosts();

    theoryForm.reset();
});

// Votação
function upvote(i) {
    posts[i].votes++;
    savePosts();
    renderPosts();
}
function downvote(i) {
    posts[i].votes--;
    savePosts();
    renderPosts();
}

// Comentários
function addComment(i) {
    const input = document.getElementById(`comment-${i}`);
    const text = input.value.trim();

    if (!text) return;

    posts[i].comments.push(text);
    savePosts();
    renderPosts();
}

// Sistema de Pesquisa
document.getElementById("searchInput").addEventListener("input", function(e) {
    const term = e.target.value.toLowerCase();
    const postsHTML = document.querySelectorAll(".post");

    postsHTML.forEach(post => {
        const title = post.querySelector("h3").innerText.toLowerCase();
        const content = post.querySelector("p").innerText.toLowerCase();

        if (title.includes(term) || content.includes(term)) {
            post.style.display = "flex";
        } else {
            post.style.display = "none";
        }
    });
});
