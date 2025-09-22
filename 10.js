// 10. Palindróm ellenőrzés
// Feladat: Írj egy palindrom(szo) függvényt, ami visszaadja, hogy a szöveg palindróm-e.
//  Pl: "görög" → igaz, "alma" → hamis
// “indul a görög aludni" → igaz

let bekert_szo = prompt("Kérlek adj meg egy szót! ")

function palindrom(szo) {
    let kisbetus_szo = szo.toLowerCase()
    let szokoz_nelkuli_szo = kisbetus_szo.replace(/\s/g, "");
    let forditott_szo = szokoz_nelkuli_szo.split("").reverse().join("");
    console.log(szokoz_nelkuli_szo)
    console.log(forditott_szo)
    return szokoz_nelkuli_szo == forditott_szo
}

console.log(palindrom(bekert_szo))