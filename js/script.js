let searchBtn = document.getElementById("search-btn");
let searchForm = document.getElementById("searchForm");

searchBtn.onclick = () => {
  searchForm.classList.toggle("active");
};
let searchInput = document.getElementById("searchInput");
let products = document.querySelectorAll(".product");

searchInput.addEventListener("keyup", function () {
  let value = this.value.toLowerCase();
  products.forEach(p => {
    p.style.display = p.innerText.toLowerCase().includes(value)
      ? "block"
      : "none";
  });
});
let cartBtn = document.getElementById("cart-btn");

cartBtn.onclick = () => {
  document.getElementById("cartSidebar").classList.toggle("active");
};

function toggleCart(){
  document.getElementById("cartSidebar").classList.toggle("active");
}
let cart = [];

function addToCart(name, price, img){
  cart.push({name, price, img});
  document.getElementById("cartCount").innerText = cart.length;
  renderCart();
}

function renderCart(){
  let list = document.getElementById("cartItems");
  let total = 0;
  list.innerHTML = "";

  cart.forEach((item, index)=>{
    total += item.price;
    let li = document.createElement("li");
    li.className = "list-group-item";
    li.innerHTML = `
      <img src="${item.img}" width="40"> 
      ${item.name} - Rs ${item.price}
      <button class="btn btn-sm btn-danger float-end"
        onclick="removeItem(${index})">X</button>
    `;
    list.appendChild(li);
  });

  document.getElementById("total").innerText = total;
}

function removeItem(i){
  cart.splice(i,1);
  document.getElementById("cartCount").innerText = cart.length;
  renderCart();
}
