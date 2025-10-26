//1- ===========get total ==================

//A- set variable 
let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');

let category = document.getElementById('category');
let submit = document.getElementById('submit');

let mode = "create";
let tmp;
//B- ===== test=====

console.log(title, price, taxes, ads, discount, total, category, submit);
//C- =====Get total =====
function getTotal() {
  if (price.value != '') {
    let result = (+price.value + +taxes.value + +ads.value) - +discount.value
    //console.log(result)
    total.innerHTML = result
    total.style.background = 'green'
  } else {
    total.innerHTML = '0'
    total.style.background = '#82150d'
  }

}
//2- =========== Local storage & Create  ==================
let dataProd ;
if (localStorage.product != null) {
  dataProd = JSON.parse(localStorage.product)
  console.log(dataProd)
} else {
  dataProd = [];
}


submit.onclick = function () {
  //1-set object 
  newData = {
     title: title.value.toLowerCase(),  
  
    price: price.value,
    taxes: taxes.value,
    ads: ads.value,
    discount: discount.value,
    total: total.innerHTML,
    count: count.value,
   
    category: category.value.toLowerCase() 
  }
  //2- data valedation 

  if ( title.value != ''

    &&price.value != ''
    &&category.value != ''
    && count.value <= 100
  ){
    //1- check data
    title.style.border = "none"
price.style.border = "none "
category.style.border = "none "
count.style.border = "none "
//2-check mode
 if (mode === "create") {
    if (newData.count > 1) {
      for (let i = 0; i < newData.count; i++) {
        dataProd.push(newData);
      }
    } else {
      dataProd.push(newData);
    }
  } 
  else {
    dataProd[tmp] = newData;
    mode = "create";
    submit.innerHTML = "create";
    count.style.display = "block"
  }
 clearData();
  }else{

title.style.border = "3px solid blue "
price.style.border = "3px solid blue "
category.style.border = "3px solid blue "
count.style.border = "3px solid blue "
title.focus();
alert("plese Enter valed date And count must be <= 100 ")
  }

 
  localStorage.setItem('product', JSON.stringify(dataProd))
  console.log(dataProd)
 
  ReadData();

}

//clear dataa 
function clearData() {
  title.value = '',
    price.value = '',
    taxes.value = '',
    ads.value = '',
    discount.value = '',
    total.innerHTML = '',
    count.value = '',
    category.value = ''
}

//Read data =======================================
function ReadData() {
  getTotal();
  let table = '';
  for (i = 0; i < dataProd.length; i++) {
    table += `
             <tr>
                        <th>${i+1}</th>
                        <td>${dataProd[i].title}</td>
                        <td>${dataProd[i].price}</td>
                        <td>${dataProd[i].taxes}</td>
                        <td>${dataProd[i].discount}</td>

                        <th>${dataProd[i].total}</th>
                       
                        <td>${dataProd[i].category}</td>
                         <td><button onclick ="UpdateDate(${i})" >Update</button></td>
                         <td><button onclick = "deleteData (${i})">delete</button></td>
                      
                    </tr>` ;
  }
  document.getElementById('tbody').innerHTML = table

  let delAllBtn = document.getElementById("deleteAll");
  if (dataProd.length > 0) {


    delAllBtn.innerHTML = ` <button onclick ="DeleteAll()" >Delete All(${dataProd.length})</button>`

  } else {
    delAllBtn.innerHTML = ` `

  }

}
ReadData();

//Delete 

function deleteData(i) {
  dataProd.splice(i, 1);
  localStorage.product = JSON.stringify(dataProd);
  ReadData();
}

//Delete All 

function DeleteAll() {
  dataProd.splice(0);
  localStorage.clear();
  ReadData();
}

//Updata Data

function UpdateDate(i) {
  mode = "update";

  title.value = dataProd[i].title;
  price.value = dataProd[i].price;
  taxes.value = dataProd[i].taxes;
  discount.value = dataProd[i].discount;
  total.value = dataProd[i].total;
  category.value = dataProd[i].category;
  getTotal()
  submit.innerHTML = "update"
  count.style.display = "none"
  tmp = i;
  scroll({
    top: 0,
    behavior: 'smooth'
  })

}

// =================================================Search part ====================================================
//1==== ================SET MODE==============

 let SMode = 'title' ;
function searchMode (id){
  titleBtn = document.getElementById('searchTitle') ;
 catogeryBtn = document.getElementById('searchCategory') ;
search = document.getElementById("search") ;
 if(id == 'searchTitle'){
SMode = 'title';
titleBtn.style.background = 'green';
catogeryBtn.style.background = '#400a3a';

 }else{
SMode= 'category';
catogeryBtn.style.background = 'green';
titleBtn.style.background = '#400a3a';

 }
 search.placeholder ="Search by "+SMode ;
search.focus();
search.value = ''
ReadData();

}

//=========
function  searchData(value){
  let table  = ''
for(let i = 0 ; i < dataProd.length ; i ++){
  let match = false ;
  if (SMode== "title"){
match = dataProd[i].title.includes(value.toLowerCase());
  }else{
match = dataProd[i].category.includes(value.toLowerCase());
  }
if(match){
table += `
             <tr>
                        <th>${i}</th>
                        <td>${dataProd[i].title}</td>
                        <td>${dataProd[i].price}</td>
                        <td>${dataProd[i].taxes}</td>
                        <td>${dataProd[i].discount}</td>

                        <th>${dataProd[i].total}</th>
                       
                        <td>${dataProd[i].category}</td>
                         <td><button onclick ="UpdateDate(${i})" >Update</button></td>
                         <td><button onclick = "deleteData (${i})">delete</button></td>
                      
                    </tr>` ;
}
}
document.getElementById('tbody').innerHTML = table ;

}


