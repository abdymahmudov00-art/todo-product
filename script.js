const name = document.querySelector(".name");
const cost = document.querySelector(".cost");
const add = document.querySelector("button");
const select = document.querySelector("select");
const list = document.querySelector(".list");
const total = document.querySelector(".total");
const pieceCar = document.querySelector(".pieceCar");
const pieceFood = document.querySelector(".pieceFood");
const pieceEntertainment = document.querySelector(".pieceEntertainment");

getProduct();

add.addEventListener("click", addProduct);

function addProduct() {
  let product = {
    id: Date.now(),
    name: name.value,
    cost: +cost.value,
    category: select.value.toLowerCase(),
  };

  let data = JSON.parse(localStorage.getItem("products")) || [];
  data.push(product);
  localStorage.setItem("products", JSON.stringify(data));

  name.value = "";
  cost.value = "";
  list.innerHTML = "";
  select.value = "car";
  getProduct();
}

function getProduct() {
  let data = JSON.parse(localStorage.getItem("products")) || [];
  list.innerHTML = "";

  data.forEach((el) => {
    const card = document.createElement("div");
    card.classList.add("card");

    const text = document.createElement("p");
    text.textContent = el.name;

    const btns = document.createElement("div");
    btns.classList.add("btns");

    const price = document.createElement("p");
    price.textContent = `${el.cost} KGZ`;

    const del = document.createElement("span");
    del.innerHTML = `<ion-icon name="close-outline"></ion-icon>`;
    del.addEventListener("click", () => delProduct(el.id));

    btns.append(price);
    btns.append(del);
    card.append(text);
    card.append(btns);
    list.append(card);
  });

  let totalPrice = data.reduce((acc, el) => acc + el.cost, 0);
  total.textContent = `${totalPrice} KGZ`;

  let car = data.filter((el) => el.category === "car").length;
  let food = data.filter((el) => el.category === "food").length;
  let entertainment = data.filter(
    (el) => el.category === "entertainment"
  ).length;

  let totalCategory = car + food + entertainment;

  if (totalCategory === 0) {
    pieceCar.style.width = "0%";
    pieceFood.style.width = "0%";
    pieceEntertainment.style.width = "0%";
    return;
  }

  let carPercent = (car / totalCategory) * 100;
  let foodPercent = (food / totalCategory) * 100;
  let entertainmentPercent = (entertainment / totalCategory) * 100;

  pieceCar.style.width = `${carPercent}%`;
  pieceFood.style.width = `${foodPercent}%`;
  pieceEntertainment.style.width = `${entertainmentPercent}%`;
}

function delProduct(id) {
  let data = JSON.parse(localStorage.getItem("products")) || [];
  data = data.filter((item) => item.id !== id);
  localStorage.setItem("products", JSON.stringify(data));
  getProduct();
}
