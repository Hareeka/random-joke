let para = document.getElementById("joke-para");
let button = document.getElementById("getjoke");

button.addEventListener("click", () => {
    fetch("https://official-joke-api.appspot.com/random_joke")
        .then(res => res.json())
        .then(data => {
            console.log(data); 
            console.log(data.punchline);  
        })
        
});
