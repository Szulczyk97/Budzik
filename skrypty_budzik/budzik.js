window.addEventListener("load",()=>{
	let ustaw = document.getElementById("ustaw");

	ustaw.addEventListener("click",function zegar(){
		const muzyka = new Audio("./dzwiek_budzik/syrena.mp3");
		let blad1 = document.getElementById("blad1");
		let blad2 = document.getElementById("blad2");
		let flaga1 = 0;
		let flaga2 = 0;
		let data = document.getElementById("pobierz_date");
		let wartosc_daty = data.value;
		let czas = document.getElementById("pobierz_czas");
		let wartosc_czasu = czas.value;

		if(wartosc_daty == ""){
			blad1.textContent = "Nieprawidłowy format danych w polu Data!";
			data.style.border = "2px solid red";
			flaga1 = 0;
		}else if(wartosc_daty != "00-00-0000"){
			blad1.textContent = "";
			data.style.border = "2px solid green";
			flaga1 = 1;
		}

		if(wartosc_czasu == ""){
			blad2.textContent = "Nieprawidłowy format danych w polu Czas!";
			czas.style.border = "2px solid red";
			flaga2 = 0;
		}else{
			blad2.textContent = "";
			czas.style.border = "2px solid green";
			flaga2 = 1;
		}

		if(flaga1 == 1 && flaga2 == 1){
			ustaw.disabled = true;
			ustaw.style.cursor = "default";
			data.disabled = true;
			data.style.cursor = "default";
			czas.disabled = true;
			czas.style.cursor = "default";

			let dzien_pop = wartosc_daty.substr(8,9);
			let miesiac_pop = wartosc_daty.substr(4,4);
			let miesiac_tab = Array.from(miesiac_pop);
			miesiac_tab.shift();
			miesiac_tab.pop();
			let reszta = miesiac_tab.splice(1,1);
			miesiac_pop = miesiac_tab + reszta;
			let rok_pop = wartosc_daty.substr(0,4);
			let godziny_pop = wartosc_czasu.substr(0,2);
			let minuty_pop = wartosc_czasu.substr(3,5);
			let teraz = new Date();
			let sekundy = teraz.getSeconds();

			let ust_data = new Date();
			ust_data.setDate(dzien_pop);
			ust_data.setMonth(miesiac_pop-1);
			ust_data.setFullYear(rok_pop);
			ust_data.setHours(godziny_pop);
			ust_data.setMinutes(minuty_pop);
			ust_data.setSeconds(sekundy);

			let akt_data = teraz.getTime();
			let ust_data2 = ust_data.getTime();
			
			let roznica = ust_data2 - akt_data;
			let milis_w_dniu = 24 * 60 * 60 * 1000;
			let milis_w_godzinie = 60 * 60 * 1000;
			let milis_w_minucie = 60 * 1000;
			
			let ile_dni_w_milis = roznica / milis_w_dniu;
			let dni = Math.floor(ile_dni_w_milis);

			let ustaw_czas = document.getElementById("ustawiony_czas");
			
			if(dni < 0){
				ustaw_czas.textContent = "To wydarzenie jest już HISTORIĄ!";
			}else{
				setTimeout(zegar,1000);
				if(dni == 0){
					let ile_godzin_w_milis = roznica / milis_w_godzinie;
					let godziny_w_dniu = Math.floor(ile_godzin_w_milis);
					
					if(godziny_w_dniu == 0){
						let ile_minut_w_milis = roznica / milis_w_minucie;
						let minuty_w_dniu = Math.floor(ile_minut_w_milis);
						ustaw_czas.textContent = "Do końca czasu pozostało "+minuty_w_dniu+"minuty!";
						
						if(minuty_w_dniu == 0){
							ustaw_czas.textContent = "Czas minął!";
							document.getElementById("minal").style.display = "block";
							muzyka.play();
						}
					}else{
						let reszta_min = roznica - (godziny_w_dniu * milis_w_godzinie);
						let pozostalo_min = reszta_min / milis_w_minucie;
						pozostalo_min = Math.floor(pozostalo_min);
						if(pozostalo_min == 0){
							ustaw_czas.textContent = "Do końca czasu pozostało "+godziny_w_dniu+"godziny!";
						}else{
							ustaw_czas.textContent = "Do końca czasu pozostało "+godziny_w_dniu+"godziny, "+pozostalo_min+"minuty!";
						}
					}
				}else{
					let reszta_godzin_w_dniu = roznica - (dni * milis_w_dniu);
					let pozostalo_god = reszta_godzin_w_dniu / milis_w_godzinie;
					pozostalo_god = Math.floor(pozostalo_god);
					
					let reszta_min_w_dniu1 = roznica - (dni * milis_w_dniu);
					let pozostalo_min2 = reszta_min_w_dniu1 / milis_w_minucie;
					pozostalo_min2 = Math.floor(pozostalo_min2);
					
					let dni_i_godziny = roznica / milis_w_godzinie;
					dni_i_godziny = Math.floor(dni_i_godziny);
					let reszta_min_w_dniu2 = roznica - (dni_i_godziny * milis_w_godzinie);
					let pozostalo_min3 = reszta_min_w_dniu2 / milis_w_minucie;
					pozostalo_min3 = Math.floor(pozostalo_min3);
					
					if(pozostalo_god == 0 && pozostalo_min2 == 0){
						ustaw_czas.textContent = "Do końca czasu pozostało "+dni+"dni!";
					}else if(pozostalo_min3 == 0){
						ustaw_czas.textContent = "Do końca czasu pozostało "+dni+"dni, "+pozostalo_god+"godziny!";
					}else if(pozostalo_god == 0){
						ustaw_czas.textContent = "Do końca czasu pozostało "+dni+"dni, "+pozostalo_min2+"minuty!";
					}else{
						ustaw_czas.textContent = "Do końca czasu pozostało "+dni+"dni, "+pozostalo_god+"godziny, "+pozostalo_min3+"minuty!";
					}
				}
			}
		}else{
			ustaw.disabled = false;
		}
	});
});