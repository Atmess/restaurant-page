class Costumer{
    constructor(){
        this.cart=[];
        this.total = 0;
        this.id=crypto.randomUUID();
    }
    additem(name , priceString ,photo ,desc){
        const priceNumber = parseFloat(priceString.replace('$', ''));

        this.cart.push({ 
            name: name, 
            price: priceNumber, 
            photo: photo, 
            desc: desc 
        });
        this.total +=priceNumber;
        console.log(`Added ${name}! Current Total: $${this.total.toFixed(2)}`);
        
        // Tell the screen to update right after the math is done
        this.updateUI();
    }

    updateUI(){
        const cartTextElement = document.getElementById('cart-total-text');
        
        // If the element exists on the screen, update its text
        if (cartTextElement) {
            cartTextElement.textContent = `Cart: $${this.total.toFixed(2)}`;
        }
    }
    reset(){
        this.cart.length=0;
        this.total=0;
    }
}

export const costumers = new Costumer();
