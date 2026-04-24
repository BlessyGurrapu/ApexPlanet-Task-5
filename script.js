const products=[

{
id:1,
name:"Laptop",
price:55000,
image:"https://cdn-icons-png.flaticon.com/512/179/179457.png"
},

{
id:2,
name:"Headphones",
price:2500,
image:"https://cdn-icons-png.flaticon.com/512/3659/3659899.png"
},

{
id:3,
name:"Phone",
price:30000,
image:"https://cdn-icons-png.flaticon.com/512/15/15874.png"
},

{
id:4,
name:"Watch",
price:5000,
image:"https://cdn-icons-png.flaticon.com/512/2972531.png"
}

];

function displayProducts(items){

let output="";

items.forEach(product=>{

output+=`

<div class="card">

<img src="${product.image}">

<h3>${product.name}</h3>

<p class="price">
₹${product.price}
</p>

<button
onclick=
"addToCart(${product.id})">
Add To Cart
</button>

</div>

`;

});

document.getElementById(
"product-list"
).innerHTML=output;

}

displayProducts(products);

function addToCart(id){

let product=
products.find(
p=>p.id===id
);

let cart=
JSON.parse(
localStorage.getItem("cart")
)||[];

cart.push(product);

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

alert("Added To Cart");

}

document
.getElementById("search")
.addEventListener(
"keyup",
function(){

let val=
this.value.toLowerCase();

let filtered=
products.filter(p=>
p.name.toLowerCase()
.includes(val)
);

displayProducts(filtered);

});