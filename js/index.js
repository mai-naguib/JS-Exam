var setting =document.querySelector(".setting")
var searchContainer = document.getElementById("searchContainer");
var search=document.querySelector(".search");
var rowData = document.getElementById("rowData");
var category=document.querySelector(".category");
var sideNav = document.querySelector('.side-nav-menu');
var listItem = document.querySelectorAll(".listitem");
var area=document.querySelector(".area");
var ingredient=document.querySelector(".ingredient");
var contact=document.querySelector("li.contact");

searchByName("")
// side nav toggle
function toggleSideNav() {
    sideNav.classList.toggle('open');
    listItem.forEach(li => {li.classList.toggle("open");});
}
// side nav icon toggle
function toggleIcon() {
setting.classList.toggle("fa-align-justify");
setting.classList.toggle("fa-x");
}
// setting icon click
setting.addEventListener("click",toggleSideNav)
setting.addEventListener("click",toggleIcon)

// search
function showSearchInputs() {
    searchContainer.innerHTML = `
    <div class="row py-4 ">
        <div class="col-md-6 ">
            <input onkeyup="searchByName(this.value)" class="form-control bg-transparent text-white" type="text" placeholder="Search By Name">
        </div>
        <div class="col-md-6">
            <input onkeyup="searchByFirstLetter(this.value)" class="form-control bg-transparent text-white" type="text" placeholder="Search By First Letter">
        </div>
    </div>`

    rowData.innerHTML = ""
}
search.addEventListener("click",showSearchInputs)
search.addEventListener("click",toggleSideNav)
search.addEventListener("click",toggleIcon)
//search by name
async function searchByName(term) {
    rowData.innerHTML = ""

    var searchNameResponse = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${term}`)
    searchNameResponse = await searchNameResponse.json()

if (searchNameResponse.meals) {
    displayMeals(searchNameResponse.meals);
} else {
    displayMeals([]);
}
}
//search by first letter
async function searchByFirstLetter(term) {
    rowData.innerHTML = ""
if (term === "") {
    term = "a"; 
}
    var searchFirstLetterResponse = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${term}`)
    searchFirstLetterResponse = await searchFirstLetterResponse.json()

if (searchFirstLetterResponse.meals) {
    displayMeals(searchFirstLetterResponse.meals);
} else {
    displayMeals([]);
}
}

// category
async function getCategories() {
    rowData.innerHTML = ""
    searchContainer.innerHTML = "";

    var categoryResponse = await fetch(`https://www.themealdb.com/api/json/v1/1/categories.php`)
    categoryResponse = await categoryResponse.json()

    displayCategories(categoryResponse.categories)
}

function displayCategories(array) {
    var cart = "";

    for (var i = 0; i < array.length; i++) {
        cart += `
        <div class="col-md-3">
                <div onclick="getCategoryMeals('${array[i].strCategory}')" class="meal position-relative overflow-hidden rounded-2 cursor-pointer">
                    <img class="w-100" src="${array[i].strCategoryThumb}" alt="" srcset="">
                    <div class="meal-layer position-absolute text-center text-black p-2">
                        <h3>${array[i].strCategory}</h3>
                        <p>${array[i].strCategoryDescription.split(" ").slice(0,20).join(" ")}</p>
                    </div>
                </div>
        </div>
        `
    }

    rowData.innerHTML = cart
}

category.addEventListener("click",getCategories)
category.addEventListener("click",toggleSideNav)
category.addEventListener("click",toggleIcon)


// category meal
async function getCategoryMeals(category) {
    rowData.innerHTML = ""

    var categoryMealResponse = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`)
    categoryMealResponse = await categoryMealResponse.json()

    displayMeals(categoryMealResponse.meals.slice(0, 20))
}
function displayMeals(array) {
    var cart = "";

    for (var i = 0; i < array.length; i++) {
        cart += `
        <div class="col-md-3">
                <div onclick="getMealDetails('${array[i].idMeal}')" class="meal position-relative overflow-hidden rounded-2 cursor-pointer">
                    <img class="w-100" src="${array[i].strMealThumb}" alt="" srcset="">
                    <div class="meal-layer position-absolute d-flex align-items-center text-black p-2">
                        <h3>${array[i].strMeal}</h3>
                    </div>
                </div>
        </div>
        `
    }

    rowData.innerHTML = cart
}
// category meal details
async function getMealDetails(mealID) {
    rowData.innerHTML = ""
    searchContainer.innerHTML = "";

    var mealDetailsResponse = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealID}`);
    mealDetailsResponse = await mealDetailsResponse.json();

    displayMealDetails(mealDetailsResponse.meals[0])
}

function displayMealDetails(meal) {
    
    searchContainer.innerHTML = "";
    var ingredients = ``

    for (let i = 1; i <= 20; i++) {
        if (meal[`strIngredient${i}`]) {
            ingredients += `<li class="alert alert-info m-2 p-1">${meal[`strMeasure${i}`]} ${meal[`strIngredient${i}`]}</li>`
        }
    }

    var tags = meal.strTags?.split(",")
    if (!tags) tags = []
    var tagsStr = ''
    for (var i = 0; i < tags.length; i++) {
        tagsStr += `
        <li class="alert alert-danger m-2 p-1">${tags[i]}</li>`
    }
    var cart = `
    <div class="col-md-4">
                <img class="w-100 rounded-3" src="${meal.strMealThumb}"
                    alt="">
                    <h2>${meal.strMeal}</h2>
            </div>
            <div class="col-md-8">
                <h2>Instructions</h2>
                <p>${meal.strInstructions}</p>
                <h3><span class="fw-bolder">Area : </span>${meal.strArea}</h3>
                <h3><span class="fw-bolder">Category : </span>${meal.strCategory}</h3>
                <h3>Recipes :</h3>
                <ul class="list-unstyled d-flex g-3 flex-wrap">
                    ${ingredients}
                </ul>

                <h3>Tags :</h3>
                <ul class="list-unstyled d-flex g-3 flex-wrap">
                    ${tagsStr}
                </ul>

                <a target="_blank" href="${meal.strSource}" class="btn btn-success">Source</a>
                <a target="_blank" href="${meal.strYoutube}" class="btn btn-danger">Youtube</a>
            </div>`

    rowData.innerHTML = cart
}
// area
async function getArea() {
    rowData.innerHTML = ""
    searchContainer.innerHTML = "";
    var getAreaRespone = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?a=list`)
    getAreaRespone = await getAreaRespone.json()
    console.log(getAreaRespone.meals);

    displayArea(getAreaRespone.meals)

}


function displayArea(array) {
    var cart = "";

    for (var i = 0; i < array.length; i++) {
        cart += `
        <div class="col-md-3">
                <div onclick="getAreaMeals('${array[i].strArea}')" class="rounded-2 text-center cursor-pointer">
                        <i class="fa-solid fa-house-laptop fa-4x"></i>
                        <h3>${array[i].strArea}</h3>
                </div>
        </div>
        `
    }

    rowData.innerHTML = cart
}
area.addEventListener("click",getArea)
area.addEventListener("click",toggleSideNav)
area.addEventListener("click",toggleIcon)

//get area meal
async function getAreaMeals(area) {
    rowData.innerHTML = ""

    var areaMealResponse = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`)
    areaMealResponse = await areaMealResponse.json()

    displayMeals(areaMealResponse.meals.slice(0, 20))
}

//Ingredients
async function getIngredients() {
    rowData.innerHTML = ""
    searchContainer.innerHTML = "";

    var ingredientsRespone = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?i=list`)
    ingredientsRespone = await ingredientsRespone.json()
    console.log(ingredientsRespone.meals);

    displayIngredients(ingredientsRespone.meals.slice(0, 20))
}


function displayIngredients(array) {
    var cart = "";

    for (var i = 0; i < array.length; i++) {
        cart += `
        <div class="col-md-3">
                <div onclick="getIngredientsMeals('${array[i].strIngredient}')" class="rounded-2 text-center cursor-pointer">
                        <i class="fa-solid fa-drumstick-bite fa-4x"></i>
                        <h3>${array[i].strIngredient}</h3>
                        <p>${array[i].strDescription.split(" ").slice(0,20).join(" ")}</p>
                </div>
        </div>
        `
    }

    rowData.innerHTML = cart
}
ingredient.addEventListener("click",getIngredients)
ingredient.addEventListener("click",toggleSideNav)
ingredient.addEventListener("click",toggleIcon)

//Ingredients Meals
async function getIngredientsMeals(ingredients) {
    rowData.innerHTML = ""

    var ingredientMealResponse = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredients}`)
    ingredientMealResponse = await ingredientMealResponse.json()

    displayMeals(ingredientMealResponse.meals.slice(0, 20))
}

//contact
function showContacts() {
   
    rowData.innerHTML = `<div class="contact min-vh-100 d-flex justify-content-center align-items-center">
    <div class="container w-75 text-center">
        <div class="row g-4">
            <div class="col-md-6">
                <input id="nameInput"  type="text" class="form-control" placeholder="Enter Your Name">
                <div id="nameAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Special characters and numbers not allowed
                </div>
            </div>
            <div class="col-md-6">
                <input id="emailInput"  type="email" class="form-control " placeholder="Enter Your Email">
                <div id="emailAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Email not valid *exemple@yyy.zzz
                </div>
            </div>
            <div class="col-md-6">
                <input id="phoneInput"  type="text" class="form-control " placeholder="Enter Your Phone">
                <div id="phoneAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Enter valid Phone Number
                </div>
            </div>
            <div class="col-md-6">
                <input id="ageInput" type="number" class="form-control " placeholder="Enter Your Age">
                <div id="ageAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Enter valid age
                </div>
            </div>
            <div class="col-md-6">
                <input  id="passwordInput"  type="password" class="form-control " placeholder="Enter Your Password">
                <div id="passwordAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Enter valid password *Minimum eight characters, at least one letter and one number:*
                </div>
            </div>
            <div class="col-md-6">
                <input  id="repasswordInput"   type="password" class="form-control " placeholder="Repassword">
                <div id="repasswordAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Enter valid repassword 
                </div>
            </div>
        </div>
        <button id="submitBtn" disabled class="btn btn-outline-danger px-2 mt-3">Submit</button>
    </div>
</div> `

document.getElementById("nameInput").addEventListener("input",validateAll)
document.getElementById("emailInput").addEventListener("input",validateAll)
document.getElementById("phoneInput").addEventListener("input",validateAll)
document.getElementById("ageInput").addEventListener("input",validateAll)
document.getElementById("passwordInput").addEventListener("input",validateAll)
document.getElementById("repasswordInput").addEventListener("input",validateAll)
var submitBtn=document.getElementById("submitBtn")
}
contact.addEventListener("click",showContacts)
contact.addEventListener("click",toggleSideNav)
contact.addEventListener("click",toggleIcon)
//validation

 var contactInputsRegex={
  nameInput:/^[a-zA-Z]+$/,
  emailInput:/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
phoneInput:/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/,
ageInput:/^(?:1?[0-9]{1,2}|200)$/,
passwordInput:/^(?=.*\d)(?=.*[a-z])[0-9a-zA-Z]{8,}$/,
}
function validateRepassword() {
    if (repasswordInput.value === "") {
        repasswordInput.nextElementSibling.classList.add("d-none");
        return false;
    }
   if (repasswordInput.value === passwordInput.value) {
        repasswordInput.nextElementSibling.classList.replace("d-block","d-none");
        return true;
    } else {
        repasswordInput.nextElementSibling.classList.replace("d-none","d-block");
        return false;
    }
}


function inputsValidation(regex,contactInputs) {
    if (contactInputs.value === "") {
        contactInputs.nextElementSibling.classList.add("d-none");
        return false;
    }
  if (regex.test(contactInputs.value)) {
contactInputs.nextElementSibling.classList.remove("d-block");
    contactInputs.nextElementSibling.classList.add("d-none");

    return true;
  }
  else{
    contactInputs.nextElementSibling.classList.remove("d-none");
    contactInputs.nextElementSibling.classList.add("d-block");


return false;

  }
}
function validateAll() {
   if(inputsValidation(contactInputsRegex.nameInput,nameInput) &
  inputsValidation(contactInputsRegex.emailInput,emailInput) &
inputsValidation(contactInputsRegex.phoneInput,phoneInput) &
inputsValidation(contactInputsRegex.ageInput,ageInput) &
inputsValidation(contactInputsRegex.passwordInput,passwordInput) &
validateRepassword())
{
 submitBtn.removeAttribute("disabled")} 
 else {
    submitBtn.setAttribute("disabled", true)
 }
}





