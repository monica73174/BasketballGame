let homeEl = document.getElementById("homeScore")
let guestEl = document.getElementById("guestScore")
let home = 0;
let guest = 0;
function add1toHome(){
    home += 1;
    homeEl.textContent = home; 
}

function add2toHome(){
    home += 2;
    homeEl.textContent = home; 
}

function add3toHome(){
    home += 3;
    homeEl.textContent = home; 
}

function add1toGuest(){
    guest += 1;
    guestEl.textContent = guest; 
}

function add2toGuest(){
    guest += 2;
    guestEl.textContent = guest;  
}

function add3toGuest(){
    guest += 3;
    guestEl.textContent = guest; 
}