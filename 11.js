// 11. Mini számológép (switch)
// Feladat: Írj egy szamologep(a, b, muvelet) függvényt, ahol a muvelet lehet '+', '-', '*', '/'.
//  Pl: szamologep(6, 3, '*') -> 18

function szamologep(a, b, muvelet) {

    switch (muvelet) {
        case '+':
            return a + b
        case '-':
            return a - b
        case '*':
            return a * b
        case '/':
            if (b === 0) {
                return "Hiba: nullával való osztás"
            }
            return a / b

        default:
            return "Ismeretlen művelet"
    }
}

console.log(szamologep(5, 6, '+'))
console.log(szamologep(6, 5, '-'))
console.log(szamologep(6, 6, '*'))
console.log(szamologep(6, 6, '/'))
console.log(szamologep(6, 0, '/'))



