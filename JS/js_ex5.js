/****** Exercici 5.1 ******/
// a.	Número d'enllaços que hi ha a la pàgina
function e51a(){
	const numEnllacos = document.querySelectorAll("a").length;
  	alert("Hi ha " + numEnllacos + " enllaços a la pàgina.");
}

// b.	Adreça (URL) del penúltim enllaç
function e51b(){
	const enllacos = document.querySelectorAll("a");

	const penultimEnllac = enllacos[enllacos.length - 2];
  	alert("L'adreça del penúltim enllaç és: " + penultimEnllac.href);

}

//c.	Numero d'enllaços que ho fan a http://www.uab.cat
function e51c(){
	const enllac = document.querySelectorAll("a");
	let contador = 0;
	
	for (let i = 0; i < enllac.length; ++i) {
		if (enllac[i].href === "http://www.uab.cat") {
			contador++
		}
	}
	alert ("Hi ha " + contador + " enllaços que apunten a http://www.uab.cat.")
}

//d.	Número d'enllaços al tercer paràgraf.
function e51d(){
	const paragrafs = document.querySelectorAll("p");

	const tercerParagraf = paragrafs[2];
	const enllacosTercerParagraf = tercerParagraf.querySelectorAll("a");
	alert("Hi ha " + enllacosTercerParagraf.length + " enllaços al tercer paràgraf.")
}

/****** Exercici 5.2 ******/
// a. Al final de dels paràgrafs existents.
function e52a(){ 
	console.log("S'ha executat e52a");

	const paragrafs = document.querySelectorAll("p");
	const text= document.createElement("p");
	text.textContent = "Hola món!";

	if (paragrafs.length > 0) {
    const ultimParagraf = paragrafs[paragrafs.length - 1];
    ultimParagraf.after(text);
  	} 
  	else {
    document.body.append(text);
	}

}
// b. Entre el segon i el tercer paràgraf.
function e52b(){
	const paragrafs = document.querySelectorAll("p");

  	const nouParagraf = document.createElement("p");
  	nouParagraf.textContent = "Hola món!";

  	paragrafs[1].after(nouParagraf);
}


/****** Exercici 5.3 ******/
// Afegir "Salve Mundi!" a la llista en penúltima posició. 
function e53a(){	

}
// Canviar l'estil de la llista
function e53b(){
	
}


/****** Exercici 5.4 ******/
// Amagar el 2on paràgraf
function e54(){

}