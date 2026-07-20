import kiSikilFrost from "./picture/cover live twin ki-sikil frost.jpg"
import kiSikil from "./picture/cover live twin ki-sikil.jpg"
import lilLa from "./picture/cover-live-twin lil la.jpg"
import lillaTreat from "./picture/cover live twin lil-la treat.jpg"
import troubleSunny from "./picture/cover troble sunny.jpg"
import evilTwin from "./picture/cover evil twin.jpg"
import cheseburger from "./photomenu/Cheeseburger.jpg"
import salad from "./photomenu/Caesar Salad.jpg"
import cake from "./photomenu/Chocolate Cake.jpg"
import pizza from "./photomenu/Pepperoni Pizza.jpg"
import steak from "./photomenu/Ribeye Steak.jpg"
import spageti from "./photomenu/Spaghetti.jpg"

import {  costumers } from "./costumer.js"

export function loadmenu(){
    const divconten = document.getElementById('content');
            console.log("menu page")
    const menucontainer = document.createElement('div');
    menucontainer.id = "menu-content"
    menucontainer.classList.add('menu-content');


    const menuData= [
        { name: 'Cheeseburger', price: '$8.99', desc: '100% beef patty with cheddar cheese.', maker: 'Ki-sikil' },
        { name: 'Pepperoni Pizza', price: '$14.99', desc: 'Wood-fired crust with spicy pepperoni.', maker: 'Lil-la' },
        { name: 'Caesar Salad', price: '$7.99', desc: 'Crispy lettuce, parmesan, and croutons.', maker: 'Ki-sikil' },
        { name: 'Spaghetti', price: '$12.99', desc: 'Classic marinara sauce with meatballs.', maker: 'Lil-la' },
        { name: 'Ribeye Steak', price: '$24.99', desc: 'Grilled to perfection.', maker: 'Evil Twin' },
        { name: 'Chocolate Cake', price: '$5.99', desc: 'Rich chocolate fudge cake.', maker: 'Trouble Sunny' }  ];
    

    menuData.forEach(item => {
        const itemcard = document.createElement('div');
        itemcard.classList.add('card-menu');
        itemcard.id = 'itemcard'
        let photomenu
        let photomap = {
        'Cheeseburger': cheseburger,
        'Pepperoni Pizza': pizza,
        'Caesar Salad': salad,
        'Spaghetti': spageti,
        'Ribeye Steak': steak,
        'Chocolate Cake': cake
}
        let bgimg;
        if(item.maker === 'Ki-sikil'){
            bgimg =Math.random()>0.5 ?kiSikil:kiSikilFrost;
        } else if (item.maker === 'Lil-la'){
            bgimg = Math.random()>0.5 ?lilLa : lillaTreat;
        }   else if (item.maker === 'Evil Twin'){
            bgimg = evilTwin;
        } else if (item.maker === 'Trouble Sunny'){
            bgimg = troubleSunny
        }
        
        photomenu = photomap[item.name] || bgimg;
        itemcard.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('${bgimg}')`;
        itemcard.style.setProperty('--bg-image', `url('${bgimg}')`);

        itemcard.addEventListener('click',()=>{
            costumers.additem(item.name, item.price, bgimg, item.desc );
            console.log(costumers.cart)
        })

        const itemTitle = document.createElement('h2');
        itemTitle.classList.add('title-menu');
        itemTitle.textContent = item.name;

        const itemdesc = document.createElement('p');
        itemdesc.classList.add('desc-menu');
        itemdesc.textContent=item.desc;

        const itemprice = document.createElement('p');
        itemprice.classList.add('price-menu');
        itemprice.textContent=item.price;

        const itemphoto = document.createElement('img');
        itemphoto.src = photomenu;
        itemphoto.classList.add('photo-menu');
        
        itemcard.appendChild(itemTitle);
        itemcard.appendChild(itemphoto);
        itemcard.appendChild(itemdesc);
        itemcard.appendChild(itemprice);
        menucontainer.appendChild(itemcard);

    });

    divconten.appendChild(menucontainer);

}

