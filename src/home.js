import livetwin from "./picture/800px-LiveTwins.png"
import evilTwin from "./picture/cover evil twin.jpg"
import troubleSunny from "./picture/cover troble sunny.jpg"
import cake from "./photomenu/Chocolate Cake.jpg"
import pizza from "./photomenu/Pepperoni Pizza.jpg"
import { costumers } from "./costumer.js";



export function loadHome(orderclick){
  const divconten = document.getElementById('content');
            console.log("home page")
    const homecontainer = document.createElement('div');
    homecontainer.id = "home-content"
    homecontainer.classList.add('home-content');



    const mainbackground = document.createElement('div');
    mainbackground.classList.add('home-conten');

    const maincontent = document.createElement('div');
    maincontent.classList.add('home-page');

    const mainimg = document.createElement('img');
    mainimg.src=livetwin;

    const mainvideo = document.createElement('iframe');
    mainvideo.src = "https://www.youtube.com/embed/M20vA10xFwk";
    mainvideo.width = "800"; // You can change width/height or manage it via CSS
    mainvideo.height = "350";
    mainvideo.style.border = "none";
    mainvideo.allowFullscreen = true;
    mainvideo.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    

    const hometitle = document.createElement('h2');
    hometitle.textContent = 'live-twin restaurant';

    const desctitle = document.createElement('p');
    desctitle.textContent = 'follows the lives of Ki-sikil and Lil-la in opening restaurant to increase their engagment in creating better content';

    const orderhere = document.createElement('button');
    orderhere.textContent='order here';
    orderhere.addEventListener('click',orderclick);


    const samplecontainer = document.createElement('div');
    samplecontainer.classList.add('samplecontaner');

   
        const menuData= [
        { name: 'Pepperoni Pizza', price: '$14.99', desc: 'Wood-fired crust with spicy pepperoni.', maker: 'Evil Twin' },
        { name: 'Chocolate Cake', price: '$5.99', desc: 'Rich chocolate fudge cake.', maker: 'Trouble Sunny' }  
      ];
      menuData.forEach(item => {

                const itemcard = document.createElement('div');
                itemcard.classList.add('card-menu');
                itemcard.id = 'itemcard'
                let photomenu
                let photomap = {
                'Pepperoni Pizza': pizza,
                'Chocolate Cake': cake
                }
                let bgimg;
                
                if (item.maker === 'Evil Twin'){
                    bgimg = evilTwin;
                } else if (item.maker === 'Trouble Sunny'){
                    bgimg = troubleSunny
                }
                
                photomenu = photomap[item.name] || bgimg;
                itemcard.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('${bgimg}')`;
                itemcard.style.setProperty('--bg-image', `url('${bgimg}')`);
        
               
        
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
                samplecontainer.appendChild(itemcard);
        
            


      });

    
    
    divconten.appendChild(homecontainer);
    homecontainer.appendChild(mainbackground);
    mainbackground.appendChild(maincontent);
    mainbackground.appendChild(mainimg);
    maincontent.appendChild(hometitle);
    maincontent.appendChild(desctitle);
    maincontent.appendChild(orderhere);
    homecontainer.appendChild(samplecontainer);

}