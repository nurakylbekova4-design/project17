let  fruits = [
    {
        title:"банан",
        price:120,
        id : 1,
        image : "https://io.activecloud.com/static-green-market/1400x1400-1521809-1669315925134.jpg?id=65953&version=1"
    },

    {
        title:"мандарин",
        price:200,
        id : 2,
        image : "https://balifoodstore.com/736-large_default/orange-mandarin.jpg"
    },

    {
        title:"клубника",
        price:100,
        id :3,
        image : "https://edaplus.info/food_pictures/strawberry.jpg"
    }
]

const box = document.querySelector (".box")

box.innerHTML = fruits.map ((item) =>{
    return ` <div>
       <img class= "bot" src="${item.image}"alt=""/>
            <h2>${item.title}</h2>
            <p> ${item.price} </p>
            <h3> ${item.id} </h3>
           </div>`
}).join ("")



// API 
// A = Application
// P = Programming
// I = Interface


const result = document.querySelector (".result")

function getPost () {
    fetch  ("https://jsonplaceholder.typicode.com/posts").then ((response)=> {
        // console.log (response)
        return response.json()
    }).then ((post)=> {
        console.log(post) ;
        result.innerHTML = post.map((item)=>{
            return `<div>
            <h3> ${item.title} </h3> 
            <p> ${item.body} </p>
             </div>`
        }) .join ("")
    })
} 

getPost ()

console.log (fruits) ;