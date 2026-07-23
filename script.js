function searchIceCream(){

let item=document.getElementById("searchBox").value;

if(item==""){

alert("Please enter an ice cream name.");

}
else{

alert("Searching for: "+item+" 🍦");

}

}

function submitOrder(){

alert("🎉 Order Placed Successfully!\n\nThank you for choosing Sweet Scoops.");

}

let buttons=document.querySelectorAll("button");

buttons.forEach(function(btn){

btn.addEventListener("mouseover",function(){

btn.style.transform="scale(1.08)";

});

btn.addEventListener("mouseout",function(){

btn.style.transform="scale(1)";

});

});