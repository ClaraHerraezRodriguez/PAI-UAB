// // EXERCICI 9
// const titol = document.getElementById("titol");
// const paragraf = document.getElementById("paragraf");
// const boto = document.getElementById("boto");

// boto.addEventListener("click", () => {
//   titol.textContent = "Títol canviat!";
//   paragraf.style.color = "blue";
// });


// // EXERCICI 10
// const ciutat = document.getElementById("ciutat");
// const boto = document.getElementById("boto");
// const resultat = document.getElementById("resultat");

// function comprovarCiutat() {
//   const text = ciutat.value.trim();

//   if (text === "") {
//     resultat.textContent = "Introdueix una ciutat";
//     resultat.style.color = "red";
//   } else {
//     resultat.textContent = "Ciutat: " + text;
//     resultat.style.color = "";
//   }
// }

// boto.addEventListener("click", comprovarCiutat);

// // EXERCICI 11
// const llista = document.getElementById("llista");

// // A
// const nouItem = document.createElement("li");
// nouItem.textContent = "Tercer";
// llista.appendChild(nouItem);

// // B
// const segon = llista.children[1]; 
// if (segon) {
//   segon.remove();
// }


// EXERCICI 12
const email = document.getElementById("email");
const validar = document.getElementById("validar");
const error = document.getElementById("error");

function comprovarCorreu() {
  const text = email.value.trim();
  const posArrova = text.indexOf("@");
  const posPunt = text.indexOf(".", posArrova);

  if (posArrova !== -1 && posPunt !== -1 && text !== "") {
    // A
    error.textContent = "Correu vàlid";
    error.style.color = "green";

    // B
    const textdividit = text.slice(posArrova + 1);
    alert("El domini és: " + textdividit);
  } else {
    error.textContent = "Correu no vàlid";
    error.style.color = "red";
    alert("Revisa el correu electrònic");
  }
}

validar.addEventListener("click", comprovarCorreu);
