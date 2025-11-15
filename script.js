// Default parameter : agar function koi value paas nhi ki gayi h toh js us agguments ke liye
//  automatically   default value use kr deta h.

function sum(a , b = 10) {
    return a + b;
};
console.log(sum(10));
let output = sum(5)
document.getElementById('default_parameters').innerHTML = 
"The Sum Is = " + output;

function sub(a , b = 20)  {
    return a-b;
};
console.log(sub(10));
let output1 = sub(5);
document.getElementById('default_parameters').innerHTML = 
"The Sub Is = " + output1;


function mul(a , b = 20)  {
    return a*b;
};
console.log(mul(10));
let output2 = mul(5);
document.getElementById('default_parameters').innerHTML = 
"The Multiplication Is = " + output2;

function div(a , b = 20)  {
    return a/b;
};
console.log(div(10));
let output3 = div(5);
document.getElementById('default_parameters').innerHTML = 
"The divide Is = " + output3;



function greet(name = "Guest") {
    console.log("Welcome, " +name);
}
greet();
greet("Priya And Sonu");
let fname = "Priya";
document.getElementById('default_parameters').innerHTML = 
"Name is = " + fname;