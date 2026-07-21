import { costumers } from "./costumer.js";
import eviltwin from "./picture/cover evil twin.jpg"
import troublesunny from "./picture/cover troble sunny.jpg"

export function loadcart(){
   const divconten = document.getElementById('content');
            console.log("checkout")
   const cartcontainer = document.createElement('div');

   let bgimg= Math.random()>0.5 ?eviltwin:troublesunny;
   cartcontainer.id = 'cartcontainer';
   cartcontainer.classList.add('cart-container');
    cartcontainer.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('${bgimg}')`;
    cartcontainer.style.backgroundSize = "cover";
    cartcontainer.style.backgroundPosition = "center";
    cartcontainer.style.color='white';
    

   const title = document.createElement('h1');
   title.textContent = 'your order';
    cartcontainer.appendChild(title);
   if(costumers.cart.length===0){
    const emtmsg=document.createElement('p');
        emtmsg.textContent='please order some food';
        cartcontainer.appendChild(emtmsg);

   }else {
    const orderlist = document.createElement('div');
    orderlist.classList.add('orderlist');
   
    if(orderlist ===''){
        const zorder = document.createElement('p');
        zorder.textContent='nothing here please order something';
        orderlist.appendChild(zorder);
    }
const groupitem = costumers.cart.reduce((acc , item )=>{
        if(!acc[item.name]){
            acc[item.name]={
                name : item.name,
                quantity: 0,
                totalprice : 0

            };
        }

        acc[item.name].quantity += 1;
        acc[item.name].totalprice += item.price;

        return acc;
},{})


    let grandtotal =0
    Object.values(groupitem).forEach(item => {
        const itemrow = document.createElement('div');
        itemrow.classList.add('cart-item-row');
        itemrow.innerHTML='';
        const nameSpan = document.createElement('span');
        nameSpan.textContent =`${item.quantity}x${item.name}`
        const reddot = document.createElement('span');
        reddot.className ='receipt-dots';
        const pricespan = document.createElement('span');
        pricespan.textContent = `$${item.totalprice.toFixed(2)}`

        itemrow.appendChild(nameSpan);
        itemrow.appendChild(reddot);
        itemrow.appendChild(pricespan);


        //itemrow.textContent = `${item.quantity}x${item.name} ........................ $${item.totalprice.toFixed(2)}`;
        orderlist.appendChild(itemrow);
    });
    cartcontainer.appendChild(orderlist);
    const totalDisplay = document.createElement('h2');
        totalDisplay.classList.add('cart-total-display');
        totalDisplay.textContent = `Total Cost: $${costumers.total.toFixed(2)}`;
        cartcontainer.appendChild(totalDisplay);
        
        // Optional Checkout button
        const checkoutBtn = document.createElement('button');
        checkoutBtn.textContent = "Checkout Now";
        checkoutBtn.classList.add('checkout-btn');
        checkoutBtn.addEventListener('click', () => { 
            alert(`Thank you for your purchase of $${costumers.total.toFixed(2)}!`);
            costumers.reset();
            orderlist.innerHTML='';
            orderlist.textContent ='thanks for your order' 
            costumers.updateUI();
            
            // You could add logic here to clear the cart later!
        });
        cartcontainer.appendChild(checkoutBtn);
    }

    // Append everything to the main content area
    divconten.appendChild(cartcontainer);

   }




