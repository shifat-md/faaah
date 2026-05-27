const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

noBtn.addEventListener("mouseenter", function() {

    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);

    
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
    funnyMusic.play(); 
    

    funnyMusic.currentTime = 0;
});


/*
noBtn.addEventListener("mouseleave", function() {
    noBtn.style.position = "static"; 
});
*/



yesBtn.addEventListener("click", function() {
    alert("I knew you would say Yes! ");
});

