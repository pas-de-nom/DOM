
// Boutons +, -
let plusBtns = document.querySelectorAll(".fa-plus-circle");
let minusBtns = document.querySelectorAll(".fa-minus-circle");

// Boutons poubelle
let deleteBtns = document.querySelectorAll(".fa-trash-alt");

// Boutons cœur
let likeBtns = document.querySelectorAll(".fa-heart");

// Total
let totalDisplay = document.querySelector(".total");


// -----------------------------------
// Fonction pour recalculer le total
// -----------------------------------
function updateTotal() {
  let allCards = document.querySelectorAll(".card-body .card");
  let total = 0;

  allCards.forEach((card) => {
    let price = Number(card.querySelector(".unit-price").textContent.replace("$", ""));
    let quantity = Number(card.querySelector(".quantity").textContent);
    total += price * quantity;
  });

  totalDisplay.textContent = total + " $";
}



// ---------------------------------------
// 2) Gestion des boutons "+" (augmenter)
// ---------------------------------------
plusBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    let quantitySpan = btn.nextElementSibling;
    quantitySpan.textContent = Number(quantitySpan.textContent) + 1;

    updateTotal();
  });
});



// ---------------------------------------
// 3) Gestion des boutons "-" (diminuer)
// ---------------------------------------
minusBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    let quantitySpan = btn.previousElementSibling;
    let qte = Number(quantitySpan.textContent);

    if (qte > 0) {
      quantitySpan.textContent = qte - 1;
    }

    updateTotal();
  });
});



// ---------------------------------------
// 4) Gestion du bouton poubelle (delete)
// ---------------------------------------
deleteBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Remonte au .card-body → supprime la carte entière
    btn.closest(".card-body").remove();
    updateTotal();
  });
});



// ---------------------------------------
// 5) Gestion du cœur (like / unlike)
// ---------------------------------------
likeBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Toggle couleur
    if (btn.style.color === "red") {
      btn.style.color = "black";
    } else {
      btn.style.color = "red";
    }
  });
});

updateTotal();

