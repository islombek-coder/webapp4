const sonlar = [1, 2, 3, 4, 5, 6];

const kvadratlar = sonlar.map(n => n * n);
console.log(kvadratlar);   // [1, 4, 9, 16, 25, 36]

const juftlar = sonlar.filter(n => n % 2 === 0);
console.log(juftlar);      // [2, 4, 6]