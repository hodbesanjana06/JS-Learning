// let price = "250";
// let quantity = "3";
// let deliveryCharge = "40";

// let p = Number(price)
// let q = Number(quantity)
// let c = Number(deliveryCharge);

// let total = p * q + c
// console.log("Price : ", p , " | ", "Qty : ", " | ", "Charges : ", c);

// console.log("Total Bill : ", total);




// let a = "30";
// let b = 10;

// console.log(a + b);
// console.log(a - b);
// console.log(a * b);
// console.log(typeof(a + b));

// let year = "2004"
// let currentYear = 2026
// let Birth_y = Number(year);
// console.log(`Birth Year : ${year} | current year : ${currentYear}`);
// console.log(`current Age : ${currentYear - Birth_y}`);



// let purchase = 400
// console.log("__________________________________");
// console.log(`Purchase amt : ${purchase}`);


// if(purchase >= 5000){
//     console.log("20% Discount ");
//     let dis = purchase * 20 /100
//     console.log("Your Dis : ", dis);
//     console.log(`Total Bill : ${purchase - dis}`);
// }else if(purchase >= 3000 && purchase < 5000){
//     console.log("15% Discount ");
//     let dis = purchase * 15 /100
//     console.log("Your Dis : ", dis);
//     console.log(`Total Bill : ${purchase - dis}`);
// }else if(purchase >= 1000 && purchase < 3000){
//     console.log("10% Discount ");
//     let dis = purchase * 10 /100
//     console.log("Your Dis : ", dis);
//     console.log(`Total Bill : ${purchase - dis}`);
// }
// else{
//     console.log("No Discount");    
// }





// console.log("__________________________________");
// console.log("           Movie ticket            ");

// let age = 20
// console.log(`Your age ${age}`);

// if(age < 5){
//     console.log("free ticket");
// }else if(age >= 5 && age <= 17){
//     console.log("Child ticket");
// }else if(age >= 15 && age <= 59){
//     console.log("Adult ticket");
// }else if(age >= 60 ){
//     console.log("Senior Citizen ticket");
// }else{
//     console.log("Something is wrong");
// }





// let transactions = [500, 1200, -300, 800, -100, 2000];
// for(let i = 0 ; i<= transactions.length ; i++){
//     if(transactions[i] < 0){
        
//     }else{
    
//         console.log(transactions[i]);    
//     }
// }




// for(let i = 1 ; i<= 40 ; i++){
//     if(i == 35){
//         break;
//     }else{

//         if(i % 4 == 0){
//             continue
//         }else{
//             console.log(i);
//         }
//     }
   
// }




// const password = "password123";
// let newPass = "Sanjana@123";

// if(newPass !== "password123" || newPass.length < 8 || newPass === ""){
//     console.log("try again....");
// }else{
//     console.log(newPass);
    
// }



let math = 90;
let eng = 90;
let total = math + eng;

console.log(`math : ${math} | eng : ${eng} | total : ${total}`);

if(math >= 60 && eng >= 50 && total >= 180){
    console.log("You are Eligible now for admission.....")
}else{
    console.log("Not Eligible");
}



