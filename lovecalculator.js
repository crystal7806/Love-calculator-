let boyname = prompt ("enter boy name");
let girlname = prompt ("enter girl name");

let lovepercentage = Math.floor(Math.random()*101);

console.log("love calculator");
console.log("percentage: ",lovepercentage +"%");

if(lovepercentage>=90){
    console.log("love found ❤️")
}
else if(lovepercentage>=60){
    console.log("made for each other 👌");
}
else if(lovepercentage>=40){
    console.log("best friends");
}else if(lovepercentage>=20){
    console.log("good friends");
}
else{
    console.log("nothing b/w you two can happen 😂")
}