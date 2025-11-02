AOS.init();
//         1

// function isEven(k) {
//     if (k > 0 && k % 2 === 0) {
//         console.log("juft");
//     } else {
//         console.log("toq");
//     }
// }
// isEven(6)


//       2

// const cart = [
//   { name: "Olma", price: 5000, quantity: 3 },
//   { name: "Banan", price: 7000, quantity: 2 },
//   { name: "Gilos", price: 10808, quantity: 1 },
// ];

// function getTotalPrice(cart) {
//   return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
// }

// console.log("Total price:", getTotalPrice(cart));


//         3

// let a ="AbCdE";

// let q = a.toLocaleUpperCase()
// let w = a.toLocaleLowerCase()

// console.log("katta", q, "kichik", w);


//         4

// let q = [1,2,3,4,5,6,7,8,9,10]

// let w = q.filter((i) => i % 2 )

// console.log(w);


//         5

// function factorial(n) {
//     if (n === 0) {
//         return 1;
//     }
//     return n * factorial(n - 1);
// }
// console.log(factorial(5));


//         6

// let q = 123;

// let e = Math.floor(q / 10);
// let w = Math.floor(q % 10);
// let r = Math.floor(e / 10);
// let y = q + r;
// console.log(e,w,r,);


//         7

// let q =[1,2,3,4,5,6];
// let w =q.slice(2,5)

// let t =w.repep

// console.log(w);

const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');
  const overlay = document.getElementById('overlay');

  burger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    overlay.classList.toggle('show');
  });

  overlay.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    overlay.classList.remove('show');
  });