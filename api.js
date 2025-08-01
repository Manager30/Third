
// fetch 
// 
// fetch('https://dataplaceholder.typicode.com/todos/1')
// .then(data => {
//     console.log("data", data);
//     data.json()
// })
// .then(jsondata => {
//     console.log("json");
    
// })

const postsContainer = document.querySelector(".posts-container")

// fetch('https://jsonplaceholder.typicode.com/todos/1')
//       .then(response => response.json())
//       .then(json => {
//         console.log("json", json);
        
//       })

  

fetch('https://jsonplaceholder.typicode.com/posts')
.then(response => response.json())
.then(posts => {
 console.log(posts);
 posts.forEach(post => {
    postsContainer.innerHTML += `
    <div>
    <h3>${post.tittle}</h3>
    <p>${post.body}</P>
    
    </div>
    `
 })
})
.catch(error => {
    console.error("An error occured", error);
    postsContainer.innerHTML = `
    An error occured refresh the page or check your internet connection
    `
    
})

const button = document.querySelector(".btn")

fetch('https://jsonplaceholder.typicode.com/comments')
.then(response => response.json())
.then(comments => {
    console.log(comments);
    comments.forEach(comment => {
        button.innerHTML += `
        <btn>
        <button>${comments.tittle} </button>
<button>${comments.body} </button>
        </btn>
        `
    })
})