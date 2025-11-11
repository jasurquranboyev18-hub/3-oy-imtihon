// 1 masala

// function tartibla(arr) {
//   arr.sort((a, b) => a - b);
//   let natija = [];
//   let i = 0, j = arr.length - 1;

//   while (i <= j) {
//     if (i != j) natija.push(arr[j--]);
//     natija.push(arr[i++]);
//   }

//   return natija;
// }

// console.log(tartibla([1, 2, 3, 4, 5, 6]));

// 2 masala
// function unique(arr) {
//   return arr.filter(word => arr.filter(j => j === word).length === 1);
// }

// console.log(unique(["alo", "salom", "alo", "hello", "salom"]));

// 3 masala

// function Uzun(arr) {
//   let soz = arr[0];
//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i].length > soz.length) {
//      soz = arr[i];
//     }
//   }
//   return soz;
// }

// console.log(Uzun(["salom", "kitob", "dasturlash", "kod"]));

// 4 masala

// function takror(soz, j) {
//   let natija = "";
//   for (let i = 0; i < j; i++) {
//     natija += soz;
//   }
//   return natija;
// }
// console.log(takror("salom", 3));

// 5 masala


// function umumiyElementlar(arr1, arr2) {
//   let umumiy = [];
//   for (let i = 0; i < arr1.length; i++) {
//     if (arr2.includes(arr1[i])) {
//       umumiy.push(arr1[i]);
//     }
//   }
//   return umumiy;
// }
// let arr1 =[1,2,3,4]
// let arr2 = [3,4,5,6]

// console.log(umumiyElementlar(arr1,arr2)); 



