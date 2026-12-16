
// let cart = [
//   { name: "Laptop", price: 50000, quantity: 1 },
//   { name: "Mouse", price: 500, quantity: 2 },
//   { name: "Bag", price: 1500, quantity: 1 },
//   { name: "Headphones", price: 2000, quantity: 2 }
// ];

// let total = cart.map(n=> n.price * n.quantity)
// console.log("Each Product Price ",total);

// let check = cart.filter(n=> n.price > 1000)
// console.log("Price greater than 1000 : ", check);

// let bill = cart.reduce((t , n)=> t + (n.price * n.quantity) , 0)
// console.log("Total bill : ",bill);




// console.log("--------------------------------------------------");


// let employees = [
//   { name: "Amit", salary: 25000, department: "IT" },
//   { name: "Priya", salary: 45000, department: "HR" },
//   { name: "Rahul", salary: 60000, department: "IT" },
//   { name: "Sneha", salary: 35000, department: "Finance" }
// ];

// let IT = employees.filter(n=> n.department == "IT")
// console.log("Only IT department : ",IT);

// let newSalary = employees.map(n=> n +  (n.salary * 10 / 100))
// console.log(newSalary);



let transactions = [
  { title: "Food", amount: 500, type: "expense" },
  { title: "Salary", amount: 30000, type: "income" },
  { title: "Shopping", amount: 2000, type: "expense" },
  { title: "Freelancing", amount: 5000, type: "income" },
  { title: "Travel", amount: 1500, type: "expense" }
];


let seprate = transactions.filter(n => n.type ==="expense")
let income = transactions.filter(n=> n.type=="income")
console.log(seprate);
console.log(income);

let totalincome = transactions.reduce((t , n)=> t + (n.amount), 0)
console.log("total bill  : ",totalincome);

let incomeCount = income.reduce((t , n)=> t + n.amount , 0)
console.log("income Count",incomeCount);

let expenceCount =seprate.reduce((t , n )=> t + n.amount , 0)
console.log("expence count : ", expenceCount);

let balance = incomeCount - expenceCount 
console.log("balance : ", balance);
