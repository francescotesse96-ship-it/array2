let numeri= [2,6,4,8,12];

let somma = numeri .reduce((acc,n)=> acc + n );

console.log(somma);

let  media = somma / numeri.length

console.log(media);


let valoriminori = numeri .filter((numeri) => numeri <media );

console.log(valoriminori);

let valorimaggiori = numeri .filter((numeri) => numeri > media );

console.log(valorimaggiori);



