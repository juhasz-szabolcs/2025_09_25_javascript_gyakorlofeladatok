// 9. Halmaz metszet
// Feladat: Írj egy metszet(set1, set2) függvényt, ami visszaadja két halmaz metszetét (közös elemeket).
//  Pl:
// set1 = new Set([1,2,3,4])
// set2 = new Set([3,4,5,6])

// metszet(set1, set2) -> {3,4}
let set1 = new Set([1,2,3,4])
let set2 = new Set([3,4,5,6])

function metszet(set1_, set2_) {
    let eredmeny = new Set();
    let tomb1 = Array.from(set1_)
    for (let i = 0; i < tomb1.length; i++) {
        if (set2_.has(tomb1[i])) {
            eredmeny.add(tomb1[i])
        }
        
    } 
    return eredmeny

}

console.log(metszet(set1, set2))

