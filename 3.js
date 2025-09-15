// 3. Legnagyobb szám három közül
// Feladat: Írj egy programot, ami három számot vizsgál, és kiírja a legnagyobbat.
//   használj if-else szerkezetet.

let a = 21, b = 7, c = 20
if (a > b && a > c) {
    console.log(`A legnagyobb szám az a, értéke: ${a}`)
} else if (b > a && b> c) {
    console.log(`A legnagyobb szám a b, értéke: ${b}`)
} else if (c > a && c> b) {
    console.log(`A legnagyobb szám a c, értéke: ${c}`)
} 
else {
    console.log(`Egyenlőek`)
}