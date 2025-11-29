let todo = [];

let req = prompt("please enter your request");

while (true) {
  if (req == "quit") {
    console.log("quitting the app");
    break;
  }

  if (req == "list") {
    console.log("---------------");
    for(let i=0; i<todo.length; i++) {
      console.log(i, todo[i]);
    }
    console.log("---------------");
  } else if (req == "add") {
    let task = prompt("please enter the task you want to enter");
    todo.push(task);
    console.log("task added");
  } else if(req == "delete"){
    let idx = prompt("please enter the task index");
    todo.splice(idx, 1);           //splice is used to delete the array index
    console.log("task deleted");
  } else {
    console.log("wrong request");
  }
  req = prompt("please enter your request");
}

// let heroes = [["ironman", "spiderman", "thor"],["superman", "wonder women", "flash"]];

// for(list of heroes){
//     for(hero of list){
//         console.log(hero);
//     }
// }

// for(let i=0; i<heroes.length;i++){
//     console.log(`list #${i}`);

//     for(let j=0; j<heroes[i].length; j++){
//         console.log(heroes[i][j]);
//     }
// }

// const favMovie = "avatar";
// let guess = prompt("guess my fav movie");

// while(guess != favMovie){
//     if(guess != "quit"){
//         console.log("you quit");
//         break;
//     }
//     // console.log("wrong");
//     guess = prompt("wrong guess. please try again");
// }

// if(guess == favMovie){
//     console.log("Congrats!!");
// }

// let i = 1;
// while(i<=5){
//     if(i==3){
//         break;
//     }
//     console.log(i);
//     i++;
// }

// for(let i=1; i<=3; i++){
//     for(let j=1; j<=3; j++){
//         console.log(j);
//     }
// }
// let n = prompt("write your number");
// n = parseInt(n);

// for(let i = n; i <= n*10; i=i+n){
//     console.log(i);
// }

// for(let i = 1; i<=100; i=i+2){
//     console.log(i);
// }

// for(let j = 2; j <= 1000; j = j+2){
//     console.log(j);
// }

// for(let k = 5; k <= 50; k = k+5){
//     console.log(k);
// }

// console.log("Hello World!");
// console.log("Sadhvi Sharma!");

// let a = 30;
// let b = 20;

// let output = `Total amount is: ${a + b} rupees`;
// let output2 = `Total amount is: ${a - b} rupees`;
// let output3 = `Total amount is: ${a * b} rupees`;
// let output4 = `Total amount is: ${a / b} rupees`;

// console.log(output);
// console.log(output2);
// console.log(output3);
// console.log(output4);

// let userName = prompt("enter your username");
// let age = prompt("enter your age");

// let msg = `${userName} is ${age} years old.`;
// alert(msg);

// let your = "SAdhviSHARmA";
// let idx = 8;
// if(your[idx] === your[idx].toLowerCase()){
//     console.log("character is LowerCase");
// }else{
//     console.log("character is UpperCase");
// }

// let arr = [['X', null, 'O'],[null,'X',null],['O',null,'X']];
// arr();
// arr.push(0).indexOf(0,1);

// let lang = ['c','c++','html','javascript','python','java','c#','sql'];

// lang.reverse().indexOf("javascript");

// let start = ['january','july','march','august'];

// start.shift();
// start.shift();

// start.unshift('june');
// start.unshift('july');

// let final = start.unshift('june');

// start.unshift('july');
// start.unshift('june')

// let students = ["aman","sadhvi","parth"];

// let msg = "   hello    ";
// let newMsg = msg.trim().toUpperCase();
// console.log(newMsg);

// newMsg = newMsg.toUpperCase();
// console.log(newMsg);

// let a = 23;
// let b = 42;
// let c = 12;

// if(a > b){
//     if(a > c){
//         console.log(a, "is largest");
//     }else{
//         console.log(c, "is largest");
//     }
// }
// else{
//     if(b > c){
//         console.log(b, "is largest");
//     }else{
//         console.log(c, "is largest");
//     }
// }

// let num = 20;

// if(num % 10 == 0){
//     console.log("good");
// }
// else{
//     console.log("bad");
// }

// let str = "apple";

// if(str[0] === 'a'){
//     if(str.length > 3){
//         console.log("It is a good string!");
//     }
//     else{
//         console.log("It is not a good string!");
//     }
// }

// let marks = 93;

// if(marks >= 33){
//     console.log("Pass");
//     if(marks >= 80){
//         console.log("O");
//     }else{
//         console.log("A");
//     }
// }
// else{
//     console.log("Better luck next time!");
// }

// let size = 'XS';

// if(size === 'XL'){
//     console.log(`price is : ${250} rupees`);
// }
// else if(size === 'L'){
//     console.log(`price is : ${200} rupees`);
// }
// else if(size === 'M'){
//     console.log(`price is : ${100} rupees`);
// }
// else if(size === 'S'){
//     console.log(`price is : ${50} rupees`);
// }
// else{
//     console.log("porpcorn are not available");
// }

// let marks = 50;
// if(marks >= 50){
//     console.log("pass");
// }
// else if(marks < 50){
//     console.log("fail");
// }

// let color = "green";

// if(color === "red"){
//     console.log("stop!");
// }
// if(color === "yellow"){
//     console.log("slow down!");
// }
// if(color === "green"){
//     console.log("go!");
// }

// let color = "red";
// console.log("stop");

// let color2 = "yellow";
// console.log("slow down");

// let color3 = "green";
// console.log("go");
