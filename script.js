/*
 * Implementace typované funkce pro ověření plnoletosti.
 * @param vekCislo: number
 * @returns string
 */
function overPlnoletost(vekCislo) {
    if (vekCislo >= 18) {
        return "Plnoletý/á";
    }
    else {
        return "Není plnoletý/á";
    }
}
/*
 * Hlavní funkce spuštěná po kliknutí na tlačítko.
 * Zpracovává vstup z UI, parsuje jej a zobrazuje výsledek.
 */
function zkontrolovatVek() {
    // 1. Získání elementů a typová aserce
    // TypeScript vyžaduje ověření, že element existuje (není null).
    var tbxVek = document.getElementById('tbxVek');
    var divVysledek = document.getElementById('divVysledek');
    // 2. Získání string hodnoty z <input> (zde je .value bezpečně přístupné díky as HTMLInputElement)
    var vstupniVekText = tbxVek.value;
    // Ošetření prázdného vstupu
    if (vstupniVekText === "") {
        divVysledek.innerHTML = '&#9888; Prosím, zadejte svůj věk.';
        divVysledek.className = 'w3-panel w3-border w3-round w3-padding w3-red';
        return;
    }
    // 3. Typová konverze: Převod stringu na number (zásadní pro správnou logiku!)
    var vekCislo = Number(vstupniVekText);
    // Ošetření neplatného čísla (NaN - Not a Number)
    if (isNaN(vekCislo) || vekCislo < 0) {
        divVysledek.innerHTML = '&#10060; Neplatné zadání. Zadejte kladné číslo.';
        divVysledek.className = 'w3-panel w3-border w3-round w3-padding w3-red';
        return;
    }
    // 4. Volání typovaného algoritmu s číslem
    var vysledekText = overPlnoletost(vekCislo);
    // 5. Zobrazení výsledku a stylování
    divVysledek.innerHTML = "".concat(vysledekText, ". V\u00E1\u0161 v\u011Bk je ").concat(vekCislo, " let.");
    // Přidání W3.CSS tříd pro styling
    var cssClass = 'w3-panel w3-border w3-round w3-padding ';
    if (vysledekText === "Plnoletý/á") {
        cssClass += 'w3-green';
    }
    else {
        cssClass += 'w3-orange';
    }
    divVysledek.className = cssClass;
}
