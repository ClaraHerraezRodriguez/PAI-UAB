// Pas 2: esborra el text inicial del camp Nom i canvia'n el color a negre.
function netejarNom() {
  const nom = document.getElementById("nom");

  if (nom.value === "Escriu el teu nom" || nom.value === "Escriu un nom") {
    nom.value = "";
    nom.style.color = "black";
  }
}

// Pas 3: mostra a la consola el contingut del camp Nom en sortir-ne.
function mostrarConsola() {
  console.log(document.getElementById("nom").value);
}

// Passos 4 i 5: el checkbox activa o bloqueja l'espai de comentaris.
function activarComentaris() {
  const afegirComentaris = document.getElementById("afegirComentaris");
  document.getElementById("comentaris").disabled = !afegirComentaris.checked;
}

// Pas 6: valida el nom, repeteix-lo als comentaris si escau i bloqueja el botó.
function enviarFormulari() {
  const campNom = document.getElementById("nom");
  const nom = campNom.value.trim();
  const afegirComentaris = document.getElementById("afegirComentaris");
  const comentaris = document.getElementById("comentaris");

  if (!nom || nom === "Escriu el teu nom" || nom === "Escriu un nom") {
    campNom.value = "Escriu un nom";
    campNom.style.color = "red";
  } else if (!afegirComentaris.checked) {
    comentaris.value = Array(10).fill(nom).join(" ");
  }

  document.getElementById("enviar").disabled = true;
}
