
import dashboardicon from "./picture/dashboard_icon.png"
import homeicon from "./picture/home.png"
import profileicon from "./picture/profile.png"
import historyicon from "./picture/history.png"
import subscibeicon from "./picture/subscibe.png"
import massageicon from "./picture/massage.png"
import taskicon from "./picture/task.png"
import codeicon from "./picture/code.png"



export function loadSidebar(){


function sidebarmenu(iconmenu , textmenu , onclickaction ,btnId ) {
    const item = document.createElement('div');
    const buton = document.createElement('button')
    const icon = document.createElement('img');
    const text = document.createElement('h3');

    icon.src=iconmenu;
    text.textContent =textmenu;

    buton.classList.add('sidebar-btn');
    item.classList.add('sidebar-item');
    icon.classList.add('sidebar-icon');
    text.classList.add('sidebar-text');

    if (onclickaction){
        buton.addEventListener('click', onclickaction);
    }
    if (btnId) {
            buton.id = btnId;
        }
    buton.appendChild(icon);
    item.appendChild(buton);
    item.appendChild(text);
    

    return item;
}



    console.log('hello m')
    const divcontainer = document.getElementById('container');
    const divconten = document.getElementById('content');

    const sidebar = document.createElement('nav');
    sidebar.id = "sidebar";
    sidebar.classList.add('sidebar')





const dahsboard = sidebarmenu(dashboardicon, "dashboard" , function() {
                // Toggle the 'open' class on the sidebar
                sidebar.classList.toggle('open');
                // Listen for a click on the button
                });
const home = sidebarmenu(homeicon , "home");
const task = sidebarmenu(taskicon , "task");
const message = sidebarmenu(massageicon , "massage");
const profile = sidebarmenu(profileicon , "stop");
const history = sidebarmenu(historyicon , "history");
const code = sidebarmenu(codeicon , "code");
const tasks = sidebarmenu(taskicon , "task");
const subscibe = sidebarmenu(subscibeicon , "subscibe");
const cart = sidebarmenu(profileicon ,"cart :$ 0 ");
cart.querySelector('h3').id ="cart-total-text";


              


sidebar.appendChild(dahsboard);
sidebar.appendChild(cart);
sidebar.appendChild(home);
sidebar.appendChild(task);
sidebar.appendChild(message);
sidebar.appendChild(profile);
sidebar.appendChild(history);
sidebar.appendChild(code);
sidebar.appendChild(subscibe);
divcontainer.insertBefore(sidebar , divconten);

}