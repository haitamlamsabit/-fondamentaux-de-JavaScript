let prix = "250"; 
let quantite = "3"; 
const tauxTVA = 0.20;
console.log(typeof(prix));
console.log(typeof(quantite));
console.log(typeof(tauxTVA));
console.log(prix+quantite);
console.log(prix*quantite);
prix=Number(prix);
quantite=Number(quantite);
console.log(typeof(prix));
console.log(typeof(quantite));
let MontantHT=prix*quantite;
let MontantTVA=MontantHT*tauxTVA;
let MontantTTC = MontantHT+ MontantTVA; 
console.log("MontantHT",MontantHT);
console.log("MontantTVA",MontantTVA);
console.log("MontantTTC",MontantTTC);
produit={
    id:1,
    nom:"Clavier",
    prix:250,
    quantity:2,
    categorie:"Informatique"
}
console.log(produit);
produit.id=280;
produit.disponible=true;
produit.description=null;
console.log(produit);
delete produit.categorie;
console.log(produit);
console.log(produit.marque);
let p1 = { 
nom: "Souris", 
prix: 150 
}; 
let p2 = p1; 
p2.prix = 200; 
console.log(p1.prix);
console.log(p2.prix);
let p3=p1;
console.log(p3);
p3.prix=300;
console.log(p1);
console.log(p2);
console.log(p3);
console.log(p1 === p2); 
console.log(p1 === p3); 