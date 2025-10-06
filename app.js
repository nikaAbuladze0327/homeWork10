let mainWrap = document.getElementById("mainWraper");
let ul = document.getElementById("drinksUl");
let input = document.getElementById("inputF");
let sort = document.getElementById("sorter");
let lidrinks = [];

async function FunDrinks(element) {
  try {
    let response = await fetch(
      "https://www.thecocktaildb.com/api/json/v1/1/search.php?s=margarita"
    );
    if (!response.ok) {
      throw new Error("error on server");
    }
    let data = await response.json();
    let drinksArray = data.drinks;

    drinksArray.forEach((element) => {
      let li = document.createElement("li");
      lidrinks.push(li);
      li.textContent = element.strDrink;

      ul.appendChild(li);
    });
  } catch (error) {
    console.log(error);
    let errorP = document.createElement("p");
    errorP.textContent = "server has Error";
    mainWrap.appendChild(errorP);
  }
}

function dirnksFillter(usersText) {
  lidrinks.forEach((el) => {
    if (
      el.textContent
        .trim()
        .toLowerCase()
        .includes(usersText.trim().toLowerCase())
    ) {
      el.classList.remove("damale");
    } else if (el.textContent === "") {
      return;
    } else {
      el.classList.add("damale");
    }
  });
}

input.addEventListener("keyup", function () {
  dirnksFillter(this.value);
});

FunDrinks();
