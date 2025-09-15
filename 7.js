// 7. Szövegek összefűzése
// Feladat: Készíts egy szavak tömböt, pl. ["alma", "körte", "barack"].
//  Írj egy osszefuz(tomb) függvényt, ami összefűzi őket egyetlen szöveggé, szóközökkel elválasztva.
//   "alma körte barack"

function osszefuz(tomb) {
    let szoveg = ""
    for (let i = 0; i < tomb.length; i++) {
        szoveg += tomb[i] + " "
    }
    return szoveg
}

let osszefuzendo_tomb = ["alma", "körte", "barack"]
let osszefuzott_szoveg = osszefuz(osszefuzendo_tomb)
console.log(osszefuzott_szoveg)