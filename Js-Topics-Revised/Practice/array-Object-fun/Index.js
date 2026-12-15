// let nums = [5, 10, 15, 20, 25, 30];

// let check = nums.map(n => n * 3).filter(n=> n > 40)
// console.log(check);



// console.log("------------------------------------------");
// let student = {
   
//     name : 'sanjana',
//     age : 29,
//     course : "BCA",
//     marks : 200
// }
// console.log("All : ", student);
// student.city = "Pune";
// console.log("add city : ", student);
// student.marks = 100
// console.log("Update marks : ", student);




// console.log("------------------------------------------");


// let employee = {
//   name: "Rahul",
//   salary: 45000,
//   department: "IT",
//   experience: 3
// };

// employee.bonus = "5000"
// console.log("add bonus  : ",employee);



// console.log("------------------------------------------");
// let customer ={
//     name : "rahul patil",
//     email : "sanjna @gmail.com",
//     address : {
//         city : "pune",
//         pincode : 411046
//     },

//     product : {
//         name : "lapi",
//         price : 20000,
//         qty : 2
//     },

//     payment :{
//         method : "Online",
//         status : "paid"
//     }
// }
// console.log(customer);

// console.log("Customer City : ", customer.address.city);
// let total = customer.product.price * customer.product.qty
// console.log("Total Price : ", total);



// console.log("------------------------------------------");
// let user = {
//   name: "Priya",
//   age: 24,
//   address: {
//     city: "Pune",
//     state: "Maharashtra",
//     pincode: 411001
//   }
// };
// let {name , address : {city , pincode} }= user
// console.log(` name : ${name} | city : ${city} | pincode : ${pincode}`);




// console.log("------------------------------------------");
// let product = {
//   id: 101,
//   name: "Laptop",
//   price: 55000,
//   category: "Electronics"
// };
// let {name , price ,category : productType} = product
// console.log(`name : ${name} | price : ${price} | Category : ${productType}`);



// console.log("------------------------------------------");
// let BankAccount = {
//     holderName : "Rahul",
//     balance : 10000,

//     deposit : function(amt){
//         if(amt > 0){
//             this.balance += amt;
//             console.log("Deposit ", amt);
//         }else{
//             console.log("Invalid amt....");
            
//         }
//     },

//     withdraw : function(amt){
//         if(amt <= 0){
//             console.log("invalid amt...");
//         }else if(amt <= this.balance){
//             this.balance -= amt
//             console.log("withdraw : ", amt);
//         }else{
//             console.log("not sufficient balance");
//         }
//     },

//     checkBalance : function(){
//         console.log("Current balance : ", this.balance);
//     }
// }

// BankAccount.checkBalance()
// BankAccount.deposit(1000)
// BankAccount.withdraw(1000)
// BankAccount.checkBalance()




// console.log("------------------------------------------");
// function product(...prices){
//     return prices.reduce((total , n) => total + n , 0)
// }
// let result = product(100, 200 , 300 , 400)
// console.log("Total price : ",result);



// console.log("------------------------------------------");
// let calculate =(l, w)=> l * w ;
// console.log("Area : ", calculate(2, 4));



// console.log("------------------------------------------");
// function product( price , tax = 18 ){
//     let total = price * tax /100;
//     console.log(`tax : ${tax}% : price ${price}`);
//     console.log(`total price with tax :  ${total}`);
// }
// product(1000)
// product(2000 ,10)



console.log("------------------------------------------");
let user = [
    { name: "Rahul", age: 25 },
    { name: "Amit", age: 18 },
    { name: "Priya", age: 23 },
    { name: "Rohit", age: 20 },
    { name: "Sneha", age: 28 }
]
let result = (user) => {
    return user.filter(user => user.age > 21).map(user => user.name)
}
console.log(result(user));
