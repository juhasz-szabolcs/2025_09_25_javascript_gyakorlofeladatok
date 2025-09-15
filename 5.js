// 5. Tömb alapok
// Feladat: Hozz létre egy szamok tömböt a következő értékekkel: [3, 7, 2, 9, 5]
// Írd ki a tömb hosszát
// Írd ki az első és az utolsó elemet
// Add össze a tömb összes elemét egy for ciklussal

let szamok = [3, 7, 2, 9, 5]
console.log(`A tömb hossza: ${szamok.length}`)
console.log(`A tömb első eleme: ${szamok[0]}, A tömb utolsó eleme:  ${szamok[szamok.length - 1]}`)

let osszeg = 0
for (let index = 0; index < szamok.length; index++) {
    osszeg += szamok[index]
}

console.log(osszeg)