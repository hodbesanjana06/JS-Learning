// const users = [
//   { id: 1, name: "Sanjana" },
//   { id: 2, name: "Rahul" },
//   { id: 1, name: "Sanjana" },
//   { id: 3, name: "Priya" },
//   { id: 2, name: "Rahul" }
// ];
// console.log(users);


// let newUser = users.filter((u , index)=> index === users.findIndex(i => i.id === u.id));

// console.log(newUser);




// const employees = [
//   { name: "A", salary: 30000 },
//   { name: "B", salary: 50000 },
//   { name: "C", salary: 40000 },
//   { name: "D", salary: 50000 },
//   { name: "E", salary: 25000 }
// ];

// const sal = employees.map(sal => sal.salary)
// console.log(sal);

// let sorted = sal.sort()
// console.log(sorted);

// console.log("Second largest is : ", sorted[2]);



// const products = [
//   { name: "Laptop", category: "Electronics" },
//   { name: "Phone", category: "Electronics" },
//   { name: "Shirt", category: "Fashion" },
//   { name: "Jeans", category: "Fashion" },
//   { name: "Book", category: "Education" }
// ];

// let elec = products.filter(n=> n.category === "Electronics")
// console.log(elec);

// let fash = products.filter(f => f.category === "Fashion")
// console.log(fash);

// let education = products.filter(e=> e.category === "Education")
// console.log(education);




// const cart = [
//   { name: "Laptop", price: 50000, quantity: 1 },
//   { name: "Mouse", price: 500, quantity: 2 },
//   { name: "Keyboard", price: 1500, quantity: 1 }
// ];

// console.log("___________________________________");
// console.log("card : ", cart);
// console.log("-------------------------------------");


// console.log("Total Items     : ", cart.length);
// let total = cart.reduce((t , n)=> n.price + t , 0)
// console.log("Total Price     : ",total);

// if(total > 10000){
//  let dis = total *10/100 ;
//  console.log("Discount        : ", dis);
//  console.log(`Final after dis : ${total - dis}`);
// }else{
//     console.log("No discount");
// }


// console.log("---------------------------------------------");

// const users = [
//   { name: "Sanjana", age: 22, active: true },
//   { name: "Rahul", age: 17, active: false },
//   { name: "Priya", age: 25, active: true },
//   { name: "Amit", age: 19, active: true },
//   { name: "Sneha", age: 16, active: false }
// ];

// let newAge = users.filter(n => n.age >= 18)
// console.log(newAge);

// let activness = users.filter(n => n.active === true).map(n=> n.name)
// console.log("Active Users : ",activness);

// let nameContain = users.filter(n => n.name.toLowerCase().includes("a"));
// console.log(nameContain);



console.log("---------------------------------------------");
const countries = [
  { country_id: 1, country_name: "India" },
  { country_id: 2, country_name: "USA" },
  { country_id: 3, country_name: "Japan" }
];

const dropdownOptions = countries.map(country => ({
  value: country.country_id,
  label: country.country_name
}));

console.log(dropdownOptions);