let title = document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let count = document.getElementById("count");
let category = document.getElementById("category");
let submit = document.getElementById("submit");
let mood = "create";
let amp;
let darkMoodEl = document.querySelector(".dark-mood");
let bodyEl = document.getElementById("body");

function changeColor() {
  if ((darkMoodEl.value == "light")) {
    darkMoodEl.innerText = "Dark mood";
    darkMoodEl.value = "Dark";
    darkMoodEl.style.color = "#fff";
    darkMoodEl.style.background = "#111";
    bodyEl.style.background = "#222";
    bodyEl.style.color = "#fff";
    console.log(darkMoodEl.innerText);
    
  } else if(darkMoodEl.value=="Dark"){
    darkMoodEl.innerHTML = "light mood";
    darkMoodEl.value = "light";
    darkMoodEl.style.color = "#111";
    darkMoodEl.style.background = "#fff";
    bodyEl.style.background = "#f1ebeb";
    bodyEl.style.color = "#111";
    console.log("hiiiiiiiiiiiiiiiiii");
  }
}

//get total
function getTotal() {
  if (price.value != "") {
    let result = +price.value + +taxes.value + +ads.value - +discount.value;
    total.innerHTML = result;
    total.style.background = "green";
  } else {
    total.innerHTML = "";
    total.style.background = "red";
  }
}

// create product
let dataPro;
if (localStorage.product != null) {
  dataPro = JSON.parse(localStorage.product);
} else {
  dataPro = [];
}

submit.onclick = function () {
  let newPro = {
    title: title.value.toLowerCase(),
    price: price.value,
    taxes: taxes.value,
    ads: ads.value,
    discount: discount.value,
    total: total.innerHTML,
    count: count.value,
    category: category.value.toLowerCase(),
  };
  if (
    title.value != "" &&
    price.value != "" &&
    category.value != "" &&
    count.value < 100
  ) {
    if (mood === "create") {
      if (newPro.count > 1) {
        for (let i = 0; i < newPro.count; i++) {
          dataPro.push(newPro);
        }
      } else {
        dataPro.push(newPro);
      }
    } else {
      dataPro[amp] = newPro;
      mood = "create";
      submit.innerHTML = "create";
      count.style.display = "block";
      getTotal();
    }
    clearData();
  }

  // save to local storage
  localStorage.setItem("product", JSON.stringify(dataPro));
  showData();
};

// clear inputs
function clearData() {
  title.value = "";
  price.value = "";
  taxes.value = "";
  ads.value = "";
  discount.value = "";
  total.innerHTML = "";
  count.value = "";
  category.value = "";
}

// read
showData();
function showData() {
  getTotal();
  let table = "";

  for (let i = 0; i < dataPro.length; i++) {
    table += `
          <tr>
              <td>${i + 1}</td>
              <td>${dataPro[i].title}</td>
              <td>${dataPro[i].price}</td>
              <td>${dataPro[i].taxes}</td>
              <td>${dataPro[i].ads}</td>
              <td>${dataPro[i].discount}</td>
              <td>${dataPro[i].total}</td>
              <td>${dataPro[i].category}</td>
              <td><button onClick="updateData(${i})" id="update" style ="letter-spacing: 0px;">update</button></td>
              <td><button onClick="deleteProduct(${i})"id="delete"class="ddelete" style ="background: red;letter-spacing: 0px;">delete</button></td>
          </tr>
    `;
  }
  document.getElementById("tbody").innerHTML = table;
  const deleteAllEl = document.getElementById("deleteAll");
  if (dataPro.length > 0) {
    deleteAllEl.innerHTML = `
       <button onClick="deleteAll()" id="btn-delete-all"> Delete All(${dataPro.length}) </button>
    `;
  } else {
    deleteAllEl.innerHTML = "";
  }
}

// delete
function deleteProduct(i) {
  dataPro.splice(i, 1);
  localStorage.product = JSON.stringify(dataPro);
  showData();
}

function deleteAll() {
  localStorage.clear();
  dataPro.splice(0);
  showData();
}
showData();

//count

//update
function updateData(i) {
  title.value = dataPro[i].title;
  price.value = dataPro[i].price;
  taxes.value = dataPro[i].taxes;
  discount.value = dataPro[i].discount;
  ads.value = dataPro[i].ads;
  category.value = dataPro[i].category;
  getTotal();
  count.style.display = "none";
  submit.innerHTML = "update";
  mood = "update";
  amp = i;
  scroll({
    top: 0,
    behavior: "smooth",
  });
}

//search

let searchMood = "title";

let searchEl = document.getElementById("search");
function getSearchMood(id) {
  if (id == "searchTitle") {
    searchMood = "title";
    searchEl.placeholder = "search by title";
  } else {
    searchMood = "category";
  }
  searchEl.placeholder = "search by " + searchMood;
  searchEl.focus();
  searchEl.value = "";
  showData();
}

function searchData(value) {
  let table = "";
  for (let i = 0; i < dataPro.length; i++) {
    if (searchMood == "title") {
      if (dataPro[i].title.includes(value.toLowerCase())) {
        table += `
          <tr>
              <td>${i}</td>
              <td>${dataPro[i].title}</td>
              <td>${dataPro[i].price}</td>
              <td>${dataPro[i].taxes}</td>
              <td>${dataPro[i].ads}</td>
              <td>${dataPro[i].discount}</td>
              <td>${dataPro[i].total}</td>
              <td>${dataPro[i].category}</td>
              <td><button onClick="updateData(${i})" id="update" style ="letter-spacing: 0px;">update</button></td>
              <td><button onClick="deleteProduct(${i})"id="delete"class="ddelete" style ="background: red;letter-spacing: 0px;">delete</button></td>
          </tr>
    `;
      }
    } else {
      if (dataPro[i].category.includes(value.toLowerCase())) {
        table += `
          <tr>
              <td>${i}</td>
              <td>${dataPro[i].title}</td>
              <td>${dataPro[i].price}</td>
              <td>${dataPro[i].taxes}</td>
              <td>${dataPro[i].ads}</td>
              <td>${dataPro[i].discount}</td>
              <td>${dataPro[i].total}</td>
              <td>${dataPro[i].category}</td>
              <td><button onClick="updateData(${i})" id="update" style ="letter-spacing: 0px;">update</button></td>
              <td><button onClick="deleteProduct(${i})"id="delete" style ="background: red;letter-spacing: 0px;">delete</button></td>
          </tr>
    `;
      }
    }
  }

  document.getElementById("tbody").innerHTML = table;
}

// clean data
