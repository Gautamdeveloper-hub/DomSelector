console.log("gautam")

//Class

let boxes=document.getElementsByClassName("box");
console.log(boxes);
boxes [2].style.backgroundColor="red";
boxes [3].style.backgroundColor="green"; //this a long proccss use another method
  
//ID
document.getElementById("red").style.backgroundColor="red"; // this better than above method
document.getElementById("green").style.backgroundColor="green";

//Query selector individual element
document.querySelector(".box").style.backgroundColor="blue"; // this is better than above method 
document.querySelector("#green").style.backgroundColor="red"; 

// //Query selector all element
console.log(document.querySelectorAll(".box")); // box vitra ko id class lai show garxa like all information inside boxes
document.querySelectorAll("#green").style.backgroundColor="red";  //wrong way to use query selector all
document.querySelectorAll(".box").forEach((box) => {
    box.style.backgroundColor="green";
}
)
