var city="cairo";
var city="luxor";
console.log("city(var): ", city);


let country="Egypt";
//let country="Morocco";  can't be redeclared
country="morocco";
console.log("country(let): ", country);


const pi=3.14;
//pi=7; this error will appear in runtime
console.log("pi: ", pi);

document.body.style.textAlign="center";
document.body.style.fontSize="30px";

let fruits=["apple", "banana", "pineapple"];
let Fpar=document.getElementById("fruits");
Fpar.innerHTML="fruits: "+fruits;


let h2=document.getElementsByClassName("text")[0];
let h3=document.querySelectorAll(".text")[1];
console.log(h2.innerText+"\n"+h3.innerText);

console.log("fruits: ",fruits);
console.log("second fruit: ",fruits[1]);

fruits[2]="orange";
console.log("fruits after changing the last fruit: ",fruits);

fruits.push("strawberry");
console.log("fruits after push: ",fruits);

fruits.pop();
console.log("fruits after pop: ",fruits);

for(let i=0; i<fruits.length; i++)
{
    console.log("fruit "+i+":"+fruits[i]);
}


//BOM standing for browser object model
console.log("window height:",window.innerHeight);
console.log("window width:",window.innerWidth);
let dimensions=document.getElementsByTagName("span")[0];
dimensions.innerHTML="window height:"+window.innerHeight+
"<br>"+"window width:"+window.innerWidth;
// window.alert("window alert!");
// window.confirm("window confirm!");
// let prompt=window.prompt("window prompt!\nenter(ok)");
// console.log(prompt);

let theme=document.getElementsByTagName("button")[0];
theme.addEventListener("click",function(e)
{
    if(e.target.style.backgroundColor=="black")
    {
        e.target.style.backgroundColor="white";
        e.target.style.color="black";
        document.body.style.backgroundColor="black";
        document.body.style.color="white";
    }
    else
    {
        e.target.style.backgroundColor="black";
        e.target.style.color="white";
        document.body.style.backgroundColor="white";
        document.body.style.color="black";
    }
})