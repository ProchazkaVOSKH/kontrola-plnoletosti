/*
 * Implementace typované funkce pro ověření plnoletosti.
 * @param vekCislo: number
 * @returns string
 */
function overPlnoletost(vekCislo: number): string {
    if (vekCislo >= 18) {
        return "Plnoletý/á";
    } else {
        return "Není plnoletý/á";
    }
}

/*
 * Hlavní funkce spuštěná po kliknutí na tlačítko.
 * Zpracovává vstup z UI, parsuje jej a zobrazuje výsledek.
 */
function zkontrolovatVek(): void { // Funkce nic nevrací, proto : void

    // 1. Získání elementů a typová aserce
    // TypeScript vyžaduje ověření, že element existuje (není null).
    const tbxVek = document.getElementById('tbxVek') as HTMLInputElement;
    const divVysledek = document.getElementById('divVysledek') as HTMLElement;

    // 2. Získání string hodnoty z <input> (zde je .value bezpečně přístupné díky as HTMLInputElement)
    const vstupniVekText: string = tbxVek.value;

    // Ošetření prázdného vstupu
    if (vstupniVekText === "") {
        divVysledek.innerHTML = '&#9888; Prosím, zadejte svůj věk.';
        divVysledek.className = 'w3-panel w3-border w3-round w3-padding w3-red';
        return;
    }

    // 3. Typová konverze: Převod stringu na number (zásadní pro správnou logiku!)
    const vekCislo: number = Number(vstupniVekText);
    
    // Ošetření neplatného čísla (NaN - Not a Number)
    if (isNaN(vekCislo) || vekCislo < 0) {
        divVysledek.innerHTML = '&#10060; Neplatné zadání. Zadejte kladné číslo.';
        divVysledek.className = 'w3-panel w3-border w3-round w3-padding w3-red';
        return;
    }

    // 4. Volání typovaného algoritmu s číslem
    const vysledekText: string = overPlnoletost(vekCislo);

    // 5. Zobrazení výsledku a stylování
    divVysledek.innerHTML = `${vysledekText}. Váš věk je ${vekCislo} let.`;

    // Přidání W3.CSS tříd pro styling
    let cssClass = 'w3-panel w3-border w3-round w3-padding ';
    if (vysledekText === "Plnoletý/á") {
        cssClass += 'w3-green';
    } else {
        cssClass += 'w3-orange';
    }
    divVysledek.className = cssClass;
}