const listProduct = [
  {
    id: 1,
    name: "Syltherine",
    description: "Stylish cafe chair",
    price: 2500000,
    oldPrice: 3500000,
    isNew: false,
    image: "product-1.jpg",
  },
  {
    id: 2,
    name: "Leviosa",
    description: "Stylish cafe chair",
    price: 2500000,
    oldPrice: null,
    isNew: false,
    image: "product-2.jpg",
  },
  {
    id: 3,
    name: "Lolito",
    description: "Luxury big sofa",
    price: 7000000,
    oldPrice: 14000000,
    isNew: false,
    image: "product-3.jpg",
  },
  {
    id: 4,
    name: "Respira",
    description: "Outdoor bar table and stool",
    price: 500000,
    oldPrice: null,
    isNew: true,
    image: "product-4.jpg",
  },
  {
    id: 5,
    name: "Grifo",
    description: "Night lamp",
    price: 1500000,
    oldPrice: null,
    isNew: false,
    image: "product-5.jpg",
  },
  {
    id: 6,
    name: "Muggo",
    description: "Small mug",
    price: 150000,
    oldPrice: null,
    isNew: true,
    image: "product-6.jpg",
  },
  {
    id: 7,
    name: "Pingky",
    description: "Cute bed set",
    price: 7000000,
    oldPrice: 10000000,
    isNew: false,
    image: "product-7.jpg",
  },
  {
    id: 8,
    name: "Potty",
    description: "Minimalist flower pot",
    price: 500000,
    oldPrice: null,
    isNew: true,
    image: "product-8.jpg",
  },
  {
    id: 9,
    name: "Ardila",
    description: "Wooden chair",
    price: 1800000,
    oldPrice: 2200000,
    isNew: false,
    image: "product-9.jpg",
  },
  {
    id: 10,
    name: "Baltsar",
    description: "Modern sofa",
    price: 9000000,
    oldPrice: null,
    isNew: false,
    image: "product-10.jpg",
  },
  {
    id: 11,
    name: "Crelia",
    description: "Office chair",
    price: 3200000,
    oldPrice: 4000000,
    isNew: true,
    image: "product-11.jpg",
  },
  {
    id: 12,
    name: "Drexon",
    description: "Dining table",
    price: 8500000,
    oldPrice: null,
    isNew: false,
    image: "product-12.jpg",
  },
  {
    id: 13,
    name: "Elvara",
    description: "Luxury armchair",
    price: 4500000,
    oldPrice: 6000000,
    isNew: false,
    image: "product-13.jpg",
  },
  {
    id: 14,
    name: "Furnix",
    description: "Bookshelf",
    price: 2700000,
    oldPrice: null,
    isNew: true,
    image: "product-14.jpg",
  },
  {
    id: 15,
    name: "Garnet",
    description: "Decor lamp",
    price: 1200000,
    oldPrice: 1500000,
    isNew: false,
    image: "product-15.jpg",
  },
  {
    id: 16,
    name: "Hovira",
    description: "Comfort sofa",
    price: 11000000,
    oldPrice: null,
    isNew: false,
    image: "product-16.jpg",
  },
  {
    id: 17,
    name: "Ivara",
    description: "Bed frame",
    price: 9500000,
    oldPrice: 12000000,
    isNew: true,
    image: "product-17.jpg",
  },
  {
    id: 18,
    name: "Jorvik",
    description: "Wooden desk",
    price: 5000000,
    oldPrice: null,
    isNew: false,
    image: "product-18.jpg",
  },
  {
    id: 19,
    name: "Kendra",
    description: "Wardrobe",
    price: 7800000,
    oldPrice: 9500000,
    isNew: false,
    image: "product-19.jpg",
  },
  {
    id: 20,
    name: "Lunara",
    description: "Modern cabinet",
    price: 6200000,
    oldPrice: null,
    isNew: true,
    image: "product-20.jpg",
  },
];

const listProductId = document.querySelector("#listProduct");
const searchInput = document.querySelector("#searchInput");
const formSearch = document.querySelector("#formSearch");
const Circle = [...document.querySelectorAll(".circle")];

function renderProducts(listProduct) {
  if (!listProduct) {
    return;
  }

  let toString = "";

  listProduct.forEach((product) => {
    let circle = "";
    circle += product.oldPrice
      ? parseInt(
          100 - Math.floor((product.price / product.oldPrice).toFixed(1) * 100),
        ) + "%"
      : product.isNew
        ? "New"
        : "";

    toString += `
    <div class="col-3 border-radius-5 position-relative">
                <div class="circle d-flex justify-center align-center">${circle}</div> 

                <img
                  src="./assets/img/46f4d5b4ffc1fe8b29f272ac0261b773.jpg"
                  alt=""
                  class="w-100"
                />
                <div class="d-flex justify-center flex-column p-5">
                  <h3>${product.name}</h3>
                  <span>${product.description}</span>
                  <div class="d-flex justify-between align-center">
                    <p>${product.price}</p>
                    <p class="text-line-through color-darkgray">${product.oldPrice ? product.oldPrice : ""}</p>
                  </div>
                </div>
              </div>
    `;
  });

  if (listProductId) {
    listProductId.innerHTML =
      toString ||
      `<h1 class="text-center w-100">Thank you, we’ll contact you soon</h1>`;
  }
}

renderProducts(listProduct);

formSearch.addEventListener("submit", (item) => {
  item.preventDefault();
  const inputValue = searchInput.value.trim().toLocaleLowerCase();
  const SearchName = listProduct.filter((product) => {
    return product.name.toLocaleLowerCase().trim().includes(inputValue);
  });
  renderProducts(SearchName);
});
