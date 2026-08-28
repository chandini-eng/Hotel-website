const navlist = document.getElementById("nav");
const menubtns = document.getElementById("menubtn");
const btnicon = menubtns.querySelector("i");
const book = document.getElementById("btn1");
const form1= document.getElementById("form");
const crossbar = document.getElementById("crossbar");

menubtns.addEventListener('click', ()=>{
    navlist.classList.toggle('active');
})

navlist.addEventListener('click', ()=>{
    navlist.classList.remove('active');
})

book.addEventListener('click', ()=>{
    form1.classList.toggle('open');
})

crossbar.addEventListener('click', ()=>{
    form1.classList.remove('open');
})