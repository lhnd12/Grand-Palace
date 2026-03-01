// Amenities scroll reveal
const amenityCards = document.querySelectorAll(".amenity-card");

function revealAmenities(){
    const windowHeight = window.innerHeight;
    const revealPoint = 150;

    amenityCards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;

        if(cardTop < windowHeight - revealPoint){
            card.classList.add("show");
        }
    });
}

window.addEventListener("scroll", revealAmenities);
window.addEventListener("load", revealAmenities);