"use strict";

const params = new URLSearchParams(window.location.search);
const category = params.get("category");
const productContainer = document.querySelector(".productlist");

fetch(`https://kea-alt-del.dk/t7/api/products?category=${category}&limit=100`)
  .then((response) => response.json())
  .then((data) => {
    showProducts(data);
  });

function showProducts(productsArr) {
  productContainer.innerHTML = "";
  productsArr.forEach((product) => {
    console.log("product", product.id);

    productContainer.innerHTML += `<article class="smallProduct${product.soldout ? " soldOut" : ""} $ {product.discount ? " discounted" : ""}"> 
    
        <img src="https://kea-alt-del.dk/t7/images/webp/640/${product.id}.webp" alt="product image" />
      
       ${product.soldout ? `<p class="soldoutTxt color_me_black_and_red">SOLD OUT</p>` : ""}

        
        <h3>Blue T20 Indian Cricket Jersey</h3>
        <p class="subtle">${product.articletype} | ${product.brandname}</p>
        <p class="price">DKK <span>1595</span>,-</p>
        <div class="discounted_element">
        ${product.discount ? `<p class="discount">-${product.discount}%</p>` : ""}
        ${product.discount ? `<p class="discounted_price">DKK <span>${Math.ceil((product.price / 100) * product.discount)}</span>,-</p>` : ""}
        ${product.discount ? `<p class="color_me_red">%</p>` : ""}
        </div>
        <a href="product.html?id=${product.id}"}>Read More</a>
      </article>`;
  });
}
