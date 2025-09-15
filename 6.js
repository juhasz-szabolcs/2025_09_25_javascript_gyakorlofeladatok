// 6. Legnagyobb szám tömbből
// Feladat: Írj egy legnagyobb(tomb) függvényt, ami visszaadja a tömb legnagyobb elemét.
//  Pl: legnagyobb([3,7,2]) -> 7

function legnagyobb(tomb) {
    let max_number = tomb[0]
    for (let i = 0; i < tomb.length; i++) {
        if (max_number < tomb[i]) {
            max_number = tomb[i]
        }
    }
    return max_number
}

let result = legnagyobb([3,7,2,9,11,6])
console.log(result)