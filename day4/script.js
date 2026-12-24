//function without parameter
function greet(){
    console.log("hello");
}
greet();

//funvtion with parameter
function greet(name){
    console.log("hello" + name);
}
greet("menaga");

// funtion with return with parameter
function add(a,b){
    return a+b;

}
var v = add(1500,2650);
console.log(v);

//function with return without parameter
function add(){
    return 1200+3000;

}
let a =  add();
console.log(a);