const button = document.getElementById("shw-posts");
const output = document.getElementById("output");
const addPostForm = document.getElementById("add-post");

async function showPosts() {
	try {
		console.log("Clicked");
		const res = await fetch("/api/posts");
		if (!res.ok) {
			throw new Error(`Failed to fetch posts: ${res.status}`);
		}
		const data = await res.json();
		console.log(data);
		output.innerHTML = "";
		data.posts.forEach((post) => {
			const postEl = document.createElement("div");
			postEl.textContent = post.title;
			output.appendChild(postEl);
		});
	} catch (error) {
		console.log(error);
		output.innerHTML = "Error loading posts.";
	}
}

async function addPost(e) {
	try{
		e.preventDefault();
		const title = document.getElementById("title").value;
		const res = await fetch("/api/posts/", {
			method: "POST",
			headers:{
				"Content-Type": "application/json",
			},
			body: JSON.stringify({ title })
		})
		if (!res.ok){
			throw new Error ("Failed to add status")	
		}
		const data = await res.json();
	} catch (error) {
		console.log(error)
	}
	showPosts()
}

addPostForm.addEventListener("submit", addPost);
button.addEventListener("click", showPosts);
