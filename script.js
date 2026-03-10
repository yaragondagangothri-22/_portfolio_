// sparkle when moving mouse

document.addEventListener("mousemove", function(e){

let sparkle = document.createElement("div");

sparkle.className = "sparkle";

sparkle.style.left = e.pageX + "px";
sparkle.style.top = e.pageY + "px";

document.body.appendChild(sparkle);

setTimeout(()=>{
sparkle.remove();
},1000);

});


// sparkle burst on click

document.addEventListener("click", function(e){

for(let i=0;i<10;i++){

let sparkle = document.createElement("div");

sparkle.className="sparkle";

sparkle.style.left=e.pageX+"px";
sparkle.style.top=e.pageY+"px";

document.body.appendChild(sparkle);

setTimeout(()=>{
sparkle.remove();
},1000);

}

});