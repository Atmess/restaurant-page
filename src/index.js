import { loadSidebar } from "./sidebar.js";
import { loadHome } from "./home.js";
import { loadabout } from "./about.js";
import { loadmenu } from "./menu.js";
import "./style.css"; 
import {  loadcart } from "./checkout.js";




const divcontainer = document.getElementById('container');
const divcontain = document.getElementById('content');
const nave = document.querySelector('nav')

const totalcart = document.createElement('button');
const textcart = document.createElement('h3');

nave.addEventListener('click',(event)=>{
    const navbtn = event.target.closest('button');
    if (!navbtn) return;
    divcontain.innerHTML='';
    if(navbtn.id==='homebtn'){    
       loadHome(gotomenu);
    }
    if(navbtn.id==='menubtn'){    
        loadmenu();
    }
    if(navbtn.id==='aboutbtn'){
        loadabout();
    }
    if(navbtn.id==='cart-total-text'){
        loadcart();
    }
});

function gotomenu(){
    const divcontain = document.getElementById('content');
    divcontain.innerHTML='';
    loadmenu();
}


console.log('hello')
console.log("hello motherf")

loadSidebar();
loadHome(gotomenu);

