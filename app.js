const productsContainer = document.getElementById("products-container");
const count = document.getElementById("products-count");

fetch("https://fakestoreapi.com/products")
  .then((response) => response.json())
  .then((products) => {
    count.textContent = products.length;

    products.forEach((product) => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <img src="${product.image}" alt="${product.title}">
        <h3>${product.title}</h3>
        <p>${product.description}</p>
        <h4>$${product.price}</h4>
        <button>კალათაში დამატება</button>
      `;

      productsContainer.appendChild(card);
    });
  })
  .catch((error) => {
    console.error("დაფიქსირდა შეცდომა!:", error);
  });
