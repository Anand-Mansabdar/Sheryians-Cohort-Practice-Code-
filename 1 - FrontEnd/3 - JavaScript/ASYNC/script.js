// function getDetails(username, cb){
//   setTimeout(() => {
//     console.log("Sending request...")
//   }, 1000);
//   setTimeout(() => {
//     console.log("Fetching data...")
//   }, 3000);
//   setTimeout(() => {
//     cb()
//   }, 6000);
// }

// getDetails("anand_mansabdar", () => {
//   console.log("Data received...")
// })

// function stepOne(cb){
//   console.log("Step 1")
//   cb()
// }
// function stepTwo(cb){
//   console.log("Step 2")
//   cb()
// }
// function stepThree(cb){
//   console.log("Step 3")
//   cb()
// }

// stepOne(() => {
//   stepTwo(() => {
//     stepThree(() => {
//       console.log("All steps executed")
//     })
//   })
// })

// const promise = new Promise((res, rej) => {
//   setTimeout(() => {
//     res("data recieved")
//   }, 3000)
// })

// promise.then(() => {
//   console.log("Promise resolved")
// }).catch((err) => {
//   console.log(err)
// })

// function stepOne(cb){
//   return new Promise((res, rej) => {
//     console.log("Step 1")
//     res();
//   })
// }

// function stepTwo(cb){
//   return new Promise((res, rej) => {
//     console.log("Step 2")
//     res();
//   })
// }

// function stepThree(cb){
//   return new Promise((res, rej) => {
//     console.log("Step 3")
//     res();
//   })
// }

// stepOne().then(stepTwo).then(stepThree).then(() => {
//   console.log("All steps done");
// })

// function orderFood(){
//   return new Promise((res, rej) => {
//       setTimeout(() => {
//         let chance = Math.random() < 0.7;
//         if(chance) res();
//         else rej()
//       }, 2000);
//   });
// }

// orderFood().then(() => {
//   console.log("Pizza delivered")
// }).catch(() => {
//   console.log("Delivery failed")
// })


// function getUser(){
//   return new Promise((res, rej) => {
//     res({
//       id : 1,
//       name : "Anand Mansabdar"
//     })
//   })
// }

// function getPosts(userId){
//   return new Promise((res, rej) => {
//     res(["title 1", "title 2", "title 3"]);
//   })
// }

// function getComments(postId){
//   return new Promise((res, rej) => {
//     setTimeout(() => {
//       res(["comment 1", "comment 2", "comment 3"])
//     }, 2000);
//   })
// }

// getUser()
// .then((data) => {
//   console.log("data received", data.name);
//   return getPosts(data.id)
// })
// .then((titles) => {
//   console.log(titles)
//   return getComments("Comment")
// }).then((comments) => {
//   console.log(comments);
// })
// .finally(() => {
//   console.log("All operations completed")
// })



// function fakeApiCall(endpoint){
//   const data = {
//     users : ["Anand", "Harsh", "Virat", "Rohit"],
//     posts : ["Post1", "Post2", "Post3", "Post4"]
//   }

//   let delay = Math.floor(Math.random() * 2000 + 1000);
  
//   return new Promise((res, rej) => {
//     setTimeout(() => {
//       console.log(data[endpoint])
//     }, delay);
//   })
// }

// fakeApiCall("users")
// .then((data) => {
//   console.log(data)
// })

// fakeApiCall("posts")
// .then((data) => {
//   console.log(data)
// })


// function getUserInfo(username){
//   return fetch(`https://api.github.com/users/${username}`).then((raw) => raw.json());
// }

// getUserInfo("async")
// .then((data) => {
//   console.log(data);
// })








// ASYNC PROJECT :- Github profile fetcher
// function fetchProfile(username){
//   return fetch(`https://api.github.com/users/${username}`).then((data) => {
//     return data.json();
//   })
// }

// fetchProfile("async").then((data) => {
//   console.log(data)
// })


// function getUserRepos(username){
//   return fetch(`https://api.github.com/users/${username}/repos`).then((data) => {
//     return data.json();
//   });
// }

// getUserRepos("asynchronousJavascriptor").then((repos) => {
//   console.log(repos);
// })

function getProfile(username){
  return fetch(`https://api.github.com/users/${username}`)
  .then((response) => {
    if(!response.ok) throw new Error("User not found");
    return response.json();
  })
}

function getRepos(username){
  return fetch(`https://api.github.com/users/${username}/repos?sort=updated`).then((response) => {
    if(!response.ok) throw new Error("Repos not found");
    return response.json();
  });
}

getRepos("async").then((data) => {
  console.log(data);
})