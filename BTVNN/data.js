let products = [
  {
    id: 1,
    name: "keo",
    category: "Thuc pham",
    price: "100000",
    quantity: 20,
    description: "Ngon",
  },
  {
    id: 2,
    name: "Tui Gucci",
    category: "Thoi trang",
    price: "100000",
    quantity: 2,
    description: "Sang",
  },
  {
    id: 3,
    name: "ipad",
    category: "Cong nghe",
    price: "100000",
    quantity: 20,
    description: "Ngon",
  },
];

let nextId = 4;
let idUpdate = null;

let formTitle = document.getElementById("formTitle");
let form = document.querySelector("#productForm");

let nameInput = document.getElementById("productName");
let categoryChoice = document.querySelector("#productCategory");
let priceInput = document.querySelector("#productPrice");
let quantityInput = document.querySelector("#productQuantity");
let descirptionInput = document.querySelector("#productDescription");

let btnSubmit = document.querySelector("#submitBtn");
let btnCancel = document.querySelector("#cancelBtn");
let btnClear = document.querySelector("#clearBtn");

let searchInput = document.querySelector("#searchInput");
let filterChoice = document.querySelector("#filterCategory");

let table = document.querySelector("#table-product");
let tableBody = document.querySelector("#tbodyProduct");

let totalProduct = document.querySelector("#totalProduct");
let totalValue = document.querySelector("#totalValue");
let totalQuantity = document.querySelector("#totalQuantity");

let init = () => {
  renderProducts();
};

let renderProducts = (list = products) => {
  let newRender = ``;

  list.forEach((product) => {
    newRender += `
        <tr>
        <td>${product.id}</td>
        <td><strong>${product.name}</strong></td>
        <td>${product.category}</td>
        <td class="price">${product.price}</td>
        <td class="quantity ">${product.quantity}</td>
        <td class="description">${product.description ? product.description : "Khong co mo ta"}</td>
        <td>
            <div class="action-buttons">
                <button class="btn-edit" onclick="editProduct(${product.id})">
                    ✏️ Sửa
                </button>
                <button class="btn-delete" onclick="deleteProduct(${product.id})">
                    🗑️ Xóa
                </button>
            </div>
        </td>
    </tr>
        `;
    tableBody.innerHTML = newRender;
  });
};

let validateForm = (name, price, quantity) => {
  if (name === "" ) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Something went wrong!",
      footer: '<a href="#">Why do I have this issue?</a>',
    });
    return false;
  }

  if (price < 0 || quantity < 0) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Something went wrong!",
      footer: '<a href="#">Why do I have this issue?</a>',
    });
    return false;
  }
  return true
};

form.addEventListener("submit", (e) => {
  e.preventDefault();

  let name = nameInput.value.trim();
  let category = categoryChoice.value;
  let price = Number(priceInput.value);
  let quantity = Number(quantityInput.value);
  let description = descirptionInput.value;

  if (!validateForm(name, price, quantity)) return;

  if (idUpdate == null) {
    let product = {
      id: nextId++,
      name,
      category,
      price,
      quantity,
      description,
    };
    products.push(product);
    Swal.fire({
      title: "Good job!",
      text: "You clicked the button!",
      icon: "success",
    });
    console.log(products);
    
  }else{
    let productUpdate = products.find(product => product.id === idUpdate)
    productUpdate.name = name
    productUpdate.price = price
    productUpdate.quantity = quantity
    productUpdate.category = category
    productUpdate.dedescription =description
  }
  renderProducts()
  form.reset()
});

let deleteProduct = (id)=>{
    let findId = products.find(product => product.id ===id);
    if(!findId);
    
    let confirmDelete = confirm("Ban co muon xoa khong");
   if(confirmDelete){
     products=products.filter(product => product.id !==findId.id);
    renderProducts(products)
   }else{

    return;
   }

    
}

let editProduct = (id)=>{
    let findProduct = products.find(product => product.id===id)
    if(!findProduct) return;

    nameInput.value=findProduct.name;
    priceInput.value=findProduct.price;
    categoryChoice.value=findProduct.category;
    quantityInput.value=findProduct.quantity;
    descirptionInput.value=findProduct.description;

    formTitle.textContent = "Sua san pham"
    btnSubmit.textContent = "Cap nhat"

    btnCancel.style.display="block"
    idUpdate = findProduct.id
}

init();
