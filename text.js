let tömb = [1,4,7,8,5];

for (let i = 0; i < tömb.length; i++) {
    const element = tömb[i];
    console.log(element);
}

tömb.forEach( (item,index) => {
    console.log(item,index)
});

let j = 10;
let n = 0;

while (n < tömb.length) {
    console.log(tömb[n]);
    n++;
}