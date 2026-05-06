async function getUser() {
    try {
        const res = await axios.get("/users");
        const users = res.data;
        const list = document.getElementById("list");
        list.innerHTML = "";
        Object.keys(users).map(function (key) {
            const userDiv = document.createElement("div");
            const span = document.createElement("span");
            span.textContent = users[key];
            const edit = document.createElement("button");
            edit.textContent = "수정";
            edit.addEventListener("click", async () => {
                const name = prompt("바꿀 이름을 입력하세요");
                if (!name) {
                    return alert("이름을 입력하세요");
                }
                try {
                    await axios.put("/user/" + key, {name});
                    getUser();
                } catch (err) {
                    console.error(err);
                }
            });
            const remove = document.createElement("button");
            remove.textContent = "삭제";
            remove.addEventListener("click", async () => {
                try {
                    await axios.delete("/user/" + key);
                    getUser();
                } catch (err) {
                    console.error(err);
                }
            });
            userDiv.appendChild(span);
            userDiv.appendChild(edit);
            userDiv.appendChild(remove);
            list.appendChild(userDiv);
            console.log(res.data);
        });
    } catch (err) {
        console.error(err);
    }
}
async function getPost() {
    try {
        const res = await axios.get("/posts");
        const posts = res.data;
        const plist = document.getElementById("plist");
        plist.innerHTML = "";
        Object.keys(posts).map(function (key) {
            const postDiv = document.createElement("div");
            const title = document.createElement("b");
            const content = document.createElement("p");
            const remove = document.createElement("button");
            title.textContent = posts[key].title;
            content.textContent = posts[key].content;
            remove.textContent = "삭제";
            remove.addEventListener("click", async () => {
                try {
                    await axios.delete("/post/" + key);
                    getPost();
                } catch (err) {
                    console.error(err);
                }
            }); 
            postDiv.appendChild(title);
            postDiv.appendChild(content);
            postDiv.appendChild(remove);
            plist.appendChild(postDiv);
            console.log(res.data);
        });
    } catch (err) {
        console.error(err);
    }
}
async function checkSession() {
    try {
        const res = await axios.get("/session");
        if (res.data.name) {
            const welcome = document.getElementById("welcome");
            const loginForm = document.getElementById("login_form");
            if (welcome) {
                welcome.textContent = `${res.data.name}님 반갑습니다`;
            }
            if (loginForm) {
                loginForm.style.display = "none";
            }
        }
    } catch (err) {
        console.error(err);
    }
}
window.onload = () => {
    getUser();
    getPost();
    checkSession();
}
document.getElementById("form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = e.target.username.value;
    if(!name) {
        return alert("이름을 입력하세요");
    }
    try {
        await axios.post("/user", {name});
        getUser();
    } catch (err) {
        console.error(err);
    }
    e.target.username.value = "";
});
document.getElementById("pform").addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = e.target.title.value;
    const content = document.getElementById("content").value;
    if (!title || !content) {
        
        return alert("제목과 내용을 입력하세요");
    }
    try {
        await axios.post("/post", {title, content});
        getPost();
    } catch (err) {
        console.error(err);
    }
    e.target.title.value = "";
    document.getElementById("content").value = "";
});
const loginForm = document.getElementById("login_form");
if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const name = document.getElementById("login_name").value;
        if (!name) {
        
            return alert("이름을 입력하세요");
        }
        try {
            await axios.get("/login?name=" + encodeURIComponent(name));
            checkSession();
        } catch (err) {
            console.error(err);
        }
        document.getElementById("login_name").value = "";    
    });
}