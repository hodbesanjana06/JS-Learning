// let username = "   john doe developer   ";
// console.log(username);

// let newName = username.trim()
// console.log(newName.toUpperCase());


// console.log("__________________________________");

// let email = "student@gmail.com";
// console.log(email.slice(7, 17));




// console.log("__________________________________");
// let sentence = "JavaScript is difficult. JavaScript is powerful.";
// let newSen = sentence.replace("JavaScript", "JS")
// console.log(newSen);




// console.log("__________________________________");
// let product = "wireless-bluetooth-headphones";
// let newLine = product.split("-")
// console.log(newLine);




// console.log("__________________________________");
// let orderId = "ORD202a61245a";
// let count =0

// for(let i= 0  ; i<= orderId.length ; i++){
//     if(orderId[i].includes("a")){
//         count = count + 1
//     }else{
//         console.log("Not Appear");
//     }
// }





// console.log("__________________________________");
// let products = ["Laptop", "Mouse", "Keyboard", "Monitor"];
// products.unshift("SANJU")
// console.log(products);
// products.splice(1 , 1 ,"WireLess mouse")
// console.log(products);

// console.log("Monitor is exists or not  : ",products.includes("Monitor"));





// console.log("__________________________________");
// let numbers = [12, 45, 23, 67, 89, 34, 90];
// console.log(numbers);

// let newArray = numbers.filter(n => n >= 40)

// console.log("Greater than 40 : ",newArray);



// console.log("__________________________________");
// let prices = [100, 250, 400, 150, 300];
// let t =0
// let newPrice = prices.map(n =>  n * 18 / 100)
// let other = prices + newPrice
// console.log(other);



// console.log("__________________________________");

// let users = [
//   { id: 1, name: "Amit", age: 22 },
//   { id: 2, name: "Rahul", age: 17 },
//   { id: 3, name: "Priya", age: 25 },
//   { id: 4, name: "Sneha", age: 16 }
// ];

// let otherArray = users.filter(n => n.age>= 18)
// console.log(otherArray);



// console.log("__________________________________");

// let employees = [
//   { id: 101, name: "Raj", salary: 25000 },
//   { id: 102, name: "Amit", salary: 45000 },
//   { id: 103, name: "Neha", salary: 35000 }
// ];
// let Find = employees.find(n => n.id == 102)
// console.log(Find);




// console.log("__________________________________");

// let students = [
//   { name: "A", marks: 85 },
//   { name: "B", marks: 45 },
//   { name: "C", marks: 92 },
//   { name: "D", marks: 65 }
// ];

// let marks = students.filter(n => n.marks > 60).map(n=> console.log(n.name , " | ", n.marks))



// console.log("__________________________________");

let orders = [
  { id: 1, amount: 500, status: "delivered" },
  { id: 2, amount: 1200, status: "pending" },
  { id: 3, amount: 800, status: "delivered" },
  { id: 4, amount: 2000, status: "cancelled" }
];
console.log(orders);

let Neworder = orders.filter(n => n.status === "delivered").reduce((t , s)=> t + s.amount ,0)
console.log("Delivered Order Payment : ",Neworder);


