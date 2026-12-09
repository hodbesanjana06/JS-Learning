// let a = 10
// let b = 20
// console.log("Before a & b values : ", a , b);

// let c = a
// a = b
// console.log("a = ",a);

// b= c
// console.log("b = ",b);

// console.log("---------------------------------------------------------------");
// let num = 15;

// let check = num % 2 == 0 ? "Even" : "Odd"
// console.log(check);


// console.log("---------------------------------------------------------------");
// let a = 45;
// let b = 78;
// let c = 32;

// if(a >= b && b >= c){
//     console.log(`${a} is the greatest number`);
// }else if(b >= a && b >= c){
//     console.log(`${b} is the greatest number`)
// }else{
//     console.log(`${c} is the greatest number`);
// }



// console.log("---------------------------------------------------------------");
// var a = 10;

// function test() {
//     let b = 20;

//     if (true) {
//         let c = 30;
//         var d = 40;
//     }

//     console.log(a);
//     console.log(b);
//     console.log(d);
//     console.log(c);
// }

// test();





// console.log("---------------------------------------------------------------");
// let num = 5
// let fact = 1

// for(let i = 1 ; i<= num ; i++){
//     fact = fact * i
// }
// console.log(`factorial of ${num} : `, fact);



// // console.log("---------------------------------------------------------------");
// let a = 10
// let b = 20

// const add = (a , b)=> (a + b)
// const sub = (a , b) => { return a - b;}
// const multi = (a , b) => a * b
// const dev = (a , b) => a /b

// console.log('add ', add(a, b));
// console.log('sub ', sub(a, b));
// console.log('mul ', multi(a,b));
// console.log('div ', dev(a,b));





// console.log("---------------------------------------------------------------");
// function greet(name){
//     console.log(`hello ${name}`);
// }

// function processUser(callback){
//     callback("Rahul")
// }
// processUser(greet)





console.log("---------------------------------------------------------------");
function Outer(){
    var count = 0;

    function inner(){
        count ++
        console.log(count);
    }

    return inner;
}

let counter = Outer();
counter()
counter()
counter()
counter()

