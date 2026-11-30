let generate = document.querySelector("#generate");
let factshow = document.querySelector("#factshow");

generate.addEventListener("click", ()=>{
    genfact();
})

async function genfact() {
    let fact= await fetch("https://catfact.ninja/fact");
    let  response = await fact.json()
    display(response.fact);

    
}
function display(response) {
    factshow.innerHTML="";
    factshow.innerHTML=`<h3>${response}</h3>`;
    
}