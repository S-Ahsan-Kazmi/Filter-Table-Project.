let myInput = document.getElementById("myInput");
let tr = document.getElementsByTagName("tr");


// console.log(myInput);
// console.log(tr[2].children[0]);
// console.log(tr);



// 


function myFunction(){
for(let i = 1; i < tr.length;i++){
    // console.log(i);
// console.log(tr[i].children[0].textContent.toLowerCase());// none
let search = tr[i].children[0].textContent.toLowerCase()
// console.log(myInput.value);
// console.log(search.includes(myInput.value));

searchInput = myInput.value.toLowerCase()

if (search.includes(searchInput)) {
    // console.log(search);
   
    // tr[i].style.display = "block"
    // console.log(tr[i]);
    // console.log(tr[1]);
    tr[i].style.display = "" 
    
    
}else{
    tr[i].style.display = "none"
}


}

}

