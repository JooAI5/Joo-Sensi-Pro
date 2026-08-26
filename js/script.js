let level = "Medium";


function setLevel(x){

level = x;


let buttons = document.querySelectorAll(".level button");


buttons.forEach(btn=>{
    btn.classList.remove("active");
});


if(x==="High"){
    buttons[0].classList.add("active");
}


if(x==="Medium"){
    buttons[1].classList.add("active");
}


if(x==="Low"){
    buttons[2].classList.add("active");
}


}



function generate(){


let phone =
document.getElementById("phone").value || "Unknown Phone";


let data = {

"General":random(170,200),
"Red Dot":random(160,200),
"2X Scope":random(150,190),
"4X Scope":random(140,180),
"Sniper Scope":random(50,100),
"Free Camera":random(100,140),
"Fire Button":random(40,60)

};



if(level==="High"){

for(let x in data){

data[x]=Math.min(200,data[x]+5);

}

}


if(level==="Low"){

for(let x in data){

data[x]=Math.max(0,data[x]-5);

}

}



let html = `

<div class="result-card">

<h2>${phone}</h2>

`;



for(let key in data){


html += `

<div class="sense">


<div class="sense-top">

<div class="number">
${data[key]}
</div>


<div>
${key}
</div>


</div>



<div class="bar">

<div class="fill" style="width:${data[key]/2}%"></div>

</div>


</div>


`;

}



html += "</div>";



document.getElementById("result").innerHTML = html;



}



function random(min,max){

return Math.floor(Math.random()*(max-min+1))+min;

}
