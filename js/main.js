///////////=========== Global=============////////////////

const productName = document.getElementById('name');
const productPrice = document.getElementById('Price');
const productCategory = document.getElementById('category');
const productDescription = document.getElementById('description');
const productPicture = document.getElementById('product-picture');
const searchInput = document.getElementById('search');
const addButton = document.getElementById('add-product');
const displayButton = document.getElementById('display');
const ProductContainer = document.getElementById('Product-container');
const deleteButton = document.getElementById('delete');
const productList = JSON.parse(localStorage.getItem('productList')) ?? [];
let Item;
let box = '';

////////////////===========functions============////////////////////

const createItem = () => {
    if ((productName.value === '' || productPrice.value === '' || productCategory.value === '' || productCategory.value === '' || productDescription.value === '')) {
        //ده عشان لو ال ال user مكتبش حاجة 
        alert("please complete the data");
        return 0;
    }
    var Item = {
        name: productName.value,
        price: productPrice.value,
        category: productCategory.value,
        description: productDescription.value,
        // picture: productPicture.value
    };
    productList.push(Item);
    localStorage.setItem('productList', JSON.stringify(productList));
    displayItem();
    clear();

}
const displayItem = () => {
    box = ''
    for (let i = 0; i < productList.length; i++) {

        box += `
        <div class="col-3">
                        <div class="card">
                            <img src="./images/portfolio-3.jpg" class="card-img-top shadow" alt="Product-image">
                            <div class="card-body">
                                <h5 class="card-title">Name:${productList[i].name}</h5>
                                <p class="card-text">Price:${productList[i].price}</p>
                                <p class="card-text">Category:${productList[i].category}</p>
                                <p class="card-text">Description:${productList[i].description}</p>
                                <div class="d-flex justify-content-between">
                                    <button type="button" id="update" class="btn btn-warning">Update</button>
                                    <button type="button"  data-product-id="${i}" id="delete" class="btn btn-outline-danger">Delete</button>
                                </div>
                            </div>
                        </div>
                    </div>`

    }
    ProductContainer.innerHTML = box;
}
const clear = () => {
    productName.value = '';
    productPrice.value = '';
    productCategory.value = '';
    productDescription.value = '';
}
const deleteItem = (index) => {
    productList.splice(index, 1);
    localStorage.setItem('productList', JSON.stringify(productList));
    displayItem();

}
const searchItem = () => {
    box = '';
    for (let i = 0; i < productList.length; i++) {
        if (productList[i].name.toLowerCase().includes(searchInput.value.toLowerCase())) {
            box += `
        <div class="col-3">
                        <div class="card">
                            <img src="./images/portfolio-3.jpg" class="card-img-top shadow" alt="Product-image">
                            <div class="card-body">
                                <h5 class="card-title">Name:${productList[i].name}</h5>
                                <p class="card-text">Price:${productList[i].price}</p>
                                <p class="card-text">Category:${productList[i].category}</p>
                                <p class="card-text">Description:${productList[i].description}</p>
                                <div class="d-flex justify-content-between">
                                    <button type="button" id="update" class="btn btn-warning">Update</button>
                                    <button type="button" data-product-id="${i}" id="delete" class="btn btn-outline-danger">Delete</button>
                                </div>
                            </div>
                        </div>
                    </div>`

        }
    };
    if (box === '') {
        box += `<h5 class="fs-1 fw-bolder">NO Item Founded</h5>`
        ProductContainer.innerHTML = box;
    }
    ProductContainer.innerHTML = box;
}


/////////////============Event Listener=============//////////////

addButton.addEventListener('click', createItem);
displayButton.addEventListener('click', displayItem);
// ده عشان مقدرش امسك ال element قبل ام اعمل create ليه فبمسك ال parent 
// واسيب ال event ي bubble وامسك ال delete بال id  
// و ده كله عشان اعرف ال index ال element ال همسحه
ProductContainer.addEventListener('click', (e) => {
    if (e.target.id === 'delete') {
        const index = e.target.dataset.productId;
        deleteItem(index);
    }
});
searchInput.addEventListener('input', searchItem);
