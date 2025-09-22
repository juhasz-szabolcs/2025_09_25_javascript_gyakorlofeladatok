// 13. Jegyek feldolgozása
// Feladat: Legyen egy jegyek tömb: [5, 3, 4, 2, 5, 5, 3]
// Számold meg, hány darab 5-ös van benne!

// Számítsd ki az átlagot!
//  (használj for ciklust.)

let jegyek = [5, 3, 4, 2, 5, 5, 3]
let otosok = 0
let jegyek_osszege = 0
for (let i = 0; i < jegyek.length; i++) {
    if (jegyek[i] == 5) {
        otosok += 1
    }
    jegyek_osszege += jegyek[i]
}

console.log("Ötösök száma: ", otosok)
console.log("Ötösök száma: ", jegyek_osszege)
let atlag = jegyek_osszege / jegyek.length
console.log("Átlag: ", atlag.toFixed(2))
