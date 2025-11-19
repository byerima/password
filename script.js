
function generateur(){

let longueur = parseInt(document.getElementById("longueur").value);
const lettresMaj = Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
const lettresMin = Array.from("abcdefghijklmnopqrstuvwxyz");
const chiffres = Array.from("0123456789");
const speciaux = Array.from("!@#$%^&*()-_=+[]{}|;:,.<>?/`~");

let btnGenerer = document.getElementById("generer");
let caseMaj = document.getElementById("majuscules");
let caseMin = document.getElementById("minuscules");
let caseChif = document.getElementById("chiffres");
let caseSpec = document.getElementById("special");

let resultatInput=document.getElementById("motdepasse")

btnGenerer.addEventListener("click",()=>{
    let longueur = parseInt(document.getElementById("longueur").value);
let resultat = "";
let pool = [];
    console.log("le click marche")
    if(caseMaj.checked){
        pool=pool.concat(lettresMaj);}

    if(caseMin.checked){
       pool= pool.concat(lettresMin);}

    if(caseChif.checked){
        pool=pool.concat(chiffres);}

    if(caseSpec.checked){
       pool= pool.concat(speciaux);}

        if (pool.length === 0) {
            resultatInput.innerText = "Choisissez au moins 1 option !";
            return;
        }

    for(let i=0;i<longueur;i++){
            resultat+=pool[Math.floor(Math.random()*pool.length)]; 
        }
    resultatInput.value=resultat;
    res
    console.log(resultat)

})
}
generateur();