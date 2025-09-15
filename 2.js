// 2. If-else gyakorlás
// Feladat: Kérj be egy számot (prompt segítségével), és írd ki:
// "Pozitív" ha nagyobb mint 0
// "Negatív" ha kisebb mint 0
// "Nulla" ha 0

let number = prompt("Kérlek adj meg egy számot! ")

let x = parseInt(number, 10)
console.log(x)
// console.log(typeof(x))

if (x > 0) {
    console.log("Pozitív")
} else if (x < 0) {
    console.log("Negatív")
} else {
    console.log("Nulla")
}