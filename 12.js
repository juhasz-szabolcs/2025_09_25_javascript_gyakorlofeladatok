// 12. Faktoriális (while ciklussal)
// Feladat: Írj egy faktorialis(n) függvényt, ami kiszámolja n! értékét egy while ciklussal.
//  Pl: faktorialis(5) -> 120

function faktorialis(num) {
    let eredmeny = 1
    for (let i = 1; i <= num; i++) {
        eredmeny *= i  
    }
    return eredmeny
}

console.log(faktorialis(5))
console.log(faktorialis(3))