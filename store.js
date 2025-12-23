let slideIndex = 1;
let slideTimer;

function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
}

function initStore() {
    const session = getCookie("sessionCookie");
    
    if (!session) {
        alert("You are not logged in!");
        window.location.href = "index.html";
        return; 
    }

    const parts = session.split('|');
    const firstName = parts[0];
    
    const welcomeSpan = document.getElementById('welcome-msg');
    welcomeSpan.innerText = "Welcome, " + firstName;

    showSlides(slideIndex);
    slideTimer = setInterval(function() { plusSlides(1) }, 5000);
    fetchProducts();
}

function logout() {
    document.cookie = "sessionCookie=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    window.location.href = "index.html";
}

function plusSlides(n) {
    showSlides(slideIndex += n);
    resetTimer();
}

function currentSlide(n) {
    showSlides(slideIndex = n);
    resetTimer();
}

function resetTimer() {
    clearInterval(slideTimer);
    slideTimer = setInterval(function() { plusSlides(1) }, 5000);
}

function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("slide");
    let radios = document.getElementsByName("slideDot");
    
    if (n > slides.length) {slideIndex = 1}    
    if (n < 1) {slideIndex = slides.length}
    
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";  
    }
    for (i = 0; i < radios.length; i++) {
        radios[i].checked = false;
    }
    
    slides[slideIndex-1].style.display = "block";  
    radios[slideIndex-1].checked = true;
}

function fetchProducts() {
    fetch('https://fakestoreapi.com/products')
        .then(res => res.json())
        .then(json => {
            const container = document.getElementById('product-list');
            container.innerHTML = "";
            
            for(let i=0; i<10; i++) {
                let p = json[i];
                let card = document.createElement('div');
                card.className = 'card';
                card.onclick = function() { window.location.href = 'details.html?id=' + p.id; };
                
                card.innerHTML = `
                    <img src="${p.image}" alt="product">
                    <h4>${p.title}</h4>
                    <p>$${p.price}</p>
                `;
                container.appendChild(card);
            }

            let slidesArr = document.getElementsByClassName("slide fade");
            
            for (let i = 0; i < slidesArr.length; i++){
                if(json.length > 0) {
                    slidesArr[i].children[0].src = json[Math.floor(Math.random() * json.length)].image;
                }
            }
        })
        .catch(err => console.error(err));
}