// Problem 1: [F. Digits Summation]

// function digitsSummations(num1, num2) {
//   let res;
//   let lastdigit1 = num1 % 10;
//   let lastdigit2 = num2 % 10;
//   return (res = lastdigit1 + lastdigit2);
// }

// console.log(digitsSummations(135, 12));

// Problem 2: [R. Age in Days]
// function printAge(age) {
//   let years = age / 365;
//   years = Math.trunc(years);
//   let remainsdays = age % 365;
//   let months = Math.trunc(remainsdays / 30);
//   let days = remainsdays % 30;
//   console.log("years:", years + " " + "months:", months + " " + "days:", days);
// }

// console.log(printAge(400));

// Problem 3: [A. Again Twenty Five!]

//Problem 4: Summation from 1 to N
// const Summation =(n)=>{
//     let sum=0;
//     for(let i=1;i<=n;i++){
//        sum+=i
//     }
//    return sum
// }

// console.log(Summation(10))

// problem 5 First digit !
// const fristDigit = (num) => {
//  const fristDigit= Number(String(num)[0]);
//  if(fristDigit%2==0){
//    console.log("Even")
//  }
//  else console.log("Odd")
// };

// console.log(fristDigit(3569));

// Problem 6: [N. Char]
// function toggleCase(letter) {
//   if (letter === letter.toLowerCase()) {
//     // It's lowercase → convert to uppercase
//     return letter.toUpperCase();
//   } else {

//     return letter.toLowerCase();
//   }
// }

// console.log(toggleCase("x"));
// console.log(toggleCase("A"));

// Problem 7: [J. Multiples]
// const printMul =(A,B)=>{
// if(A%B ==0 || B%A ==0){
//   console.log("Multiples")
// }else{
//   console.log("Not")
// }
// }

// console.log(printMul(12,5))

// Problem 8: [Three Divisors]
// const ThreeDivisors=(n)=>{
// let count=0;
// for(let i=1;i<=n;i++){
//   if(n%i==0){
//     count++;
//   }
//   if(count==3){
//     console.log("true")
//   }else{
//     console.log("false")
//   }
// }
// }
// console.log(ThreeDivisors(12))

// problem 9:[Perfect Number]
// const PerfectNumber = (n) => {
//   let sum = 0;
//   for (let i = 1; i < n; i++) {
//     if (n % i == 0) {
//       sum += i;
//     }
//   }
//   return sum == n ? "True" : "False";
// };

// console.log(PerfectNumber(28));

// problem 10: [missing number]
const missingNumber = (arr) => {
  console.log(arr.length);
};
console.log(missingNumber([9, 6, 4, 2, 3, 5, 7, 0, 1]));
