/*
var a = 45;
 let b = 56;  // Always prefer let
 // 
 
const c = 78;

console.log("a");             // Print output
console.log("b");
console.log("Hello World!");
let d;                        // Variable declaration

let e = 45;                   // Declaration + Initialization

//_____________________________________________________________________________
let w = 56;   // 'let' declares a variable and allocates memory for it.

console.log(a);

w = 67;       // Reassigning a new value to the existing variable.
              // No need to use 'let' again because the variable is already declared.

console.log(a);
//______________________________________________________________

// let a = 45;  // Error: 'a' cannot be redeclared in the same scope
// let 67 = a;  // Error: Variable name cannot start with a number
//__________________________________________________________________

let f = 67;                   // Correct declaration

let j = f;                    // Assigning value of f to b

console.log(j);               // printing b
//______________________________________________________________

//assigning string 

let groom = "vivek";
let bride = "arya"
console.log(groom,"weds" ,bride);
//           |       |
//  value passed   string passed: " "
//____________________________________________________________________
let r = 45;
  r += 56;  //r = 45+56 = 101              // assignment operator+=

console.log(r);
 let p = 46;
    p**=2
 console.log(p);

//_________________________________________________
//logical operator
// agra hum kisi bhi logical operator ke output ko 
// print krte he to uska result always turthy or falsly value me aayega
//or operator
console.log(a>b || a==b); 
// here: 
//var a = 45;
 //let b = 56; 
// 45 < 96 isiliye output will be false 

//if a = 95 and b = 45 than output true hota ya fir a= 45 and b = 45 hota tb a==b and true print hota
//  but both are false

//and operator
console.log(a<b && a==b);  // 

// a<b is true but a==b is false : in and operator true false is false 
console.log(a<b && a==b || a>=b); 
console.log(!(a<b && a==b || a>=b)); //not on and with or


//                    if - else syntax
//if (condition){
//code;
//}
//code will only run when condition is true
//else{
    //code
    //}
 
if(a<78){
    console.log("if ka code chalega");
}
else{
    console.log("agar if ka condition true nhi hua to else chalega");
}
//else statement bina if ke nhi chl skta 


else{
    console.log("agar if ka condition true nhi hua to else chalega");
}


//here is a error as else ke pass nhi he if 
// lekin bina else ke if run hota 

let kurkure = "red";
if(kurkure == "red"){
    console.log("phle red kurkure aaynge");
}
else if(kurkure == "green")
    {
    console.log("green kurkure aayenge");
}
else {
    console.log("koii bhi kurkure de do");
}


*/
//agar condition 1 se jyada ho to hum phla condition if me dalenge baki sab ko else if me daalenge
  
//using prompt 

age = Number(prompt ("ENETR YOUR age"))

// prompt method hamesha value string me deta he  


if(age > 18){
    console.log("legal age : vote do");
}
else if(age == 18)
    {
    console.log("legal age: vote do");
}
else {
    console.log("not legal age , bade hoke aao");
}




alert("password is wrong");

























/*
var a = 45;
//let b = 96;  //always use let
const c = 78;

console.log("a")    //print output
console.log("b")
console.log("Hello World");

alert("Welcome to JavaScript!");
let d; //humne variable declare
let e = 45; //humne variable declare bhi kiya hai or hmne value assign (initialization) bhi kiya he


let a = 56;   //"let"->new value -> makes new memory block for a
console.log(a);
a=67;      //no let as memory block for a is already created
console.log(a); 

//let i = 45; //error

//let 67 = a; // error

let f = 67;//correct
let b = f;//correct
console.log("b")  

*/

