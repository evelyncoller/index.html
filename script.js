const name = document.querySelector("#name");
const senha = document.querySelector("#senha");
const form = document.querySelector("form");

form.addEventListener('submit', (e) => {
   if (!name.value) {
    console.log("O nome está vazio");
   }else{
    console.log("Nenheum dos dois está vazio");
   }

   if (!name.value) {
    console.log("A senha está vazia");
   }else{
    console.log("Nenheum dos dois está vazio");
   }
    e.preventDefault()
})