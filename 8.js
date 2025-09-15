// 8. Halmaz alapok (Set)
// Feladat: Hozz létre egy halmaz nevű Set-et, és add hozzá a következő számokat: 3, 5, 3, 7, 5, 9.
// Írd ki a halmaz tartalmát!
//  (egy Set-ben nincsenek duplikált értékek.)
let tomb = [3, 7, 3, 5, 5, 9]
let halmaz = new Set();

for (let i = 0; i < tomb.length; i++) {
    halmaz.add(tomb[i])
}

console.log(halmaz)