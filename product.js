const list = document.getElementById("product-list");

fetch("http://localhost:8000/products")
  .then((res) => res.json())
  .then((data) => {
    data.forEach((product) => {
      addProductToDOM(product);
    });
  })
  .catch((err) => console.log("Error:", err));

const addBtn = document.getElementById("add-btn");

addBtn.addEventListener("click", () => {
  const input = document.getElementById("new-product");
  const priceInput = document.getElementById("new-price");
  const price = parseFloat(priceInput.value);
  const name = input.value.trim();
  const warning = document.getElementById("warning");

  if (!name || isNaN(price)) {
    warning.textContent = "Product name or price is required.";
    setTimeout(() => {
      warning.textContent = "";
    }, 2000);
    return;
  }

  fetch("http://localhost:8000/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, price }),
  })
    .then((res) => res.json())
    .then((data) => {
      addProductToDOM(data);
      input.value = "";
      priceInput.value = "";
    })
    .catch((err) => console.error("Error:", err));
});

function addProductToDOM(product) {
  const li = document.createElement("li");
  li.classList.add("list-item");

  const textSpan = document.createElement("span");
  textSpan.textContent = `ID: ${product.id} - ${product.name} - ${product.price}$`;

  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("dlt-button");
  deleteBtn.textContent = "Delete";
  deleteBtn.onclick = () => {
    fetch(`http://localhost:8000/products/${product.id}`, {
      method: "DELETE",
    })
      .then(() => li.remove())
      .catch((err) => console.error("Error:", err));
  };

  li.appendChild(textSpan);
  li.appendChild(deleteBtn);
  list.appendChild(li);
}
