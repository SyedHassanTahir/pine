const designbox = document.querySelectorAll(".main");
const designp = document.querySelectorAll(".p");

designbox.forEach(e => {
    e.addEventListener("click", function(){
        designp.forEach(p => p.style.display = "none");
        const para = this.querySelector(".p");
        if (para) {
            para.style.display = "block";
        }
    });
});

const img1 = document.getElementById("image1");
const img2 = document.getElementById("image2");
const img3 = document.getElementById("image3");

const div1 = document.getElementById("who1");
const div2 = document.getElementById("who2");
const div3 = document.getElementById("who3");

div1.addEventListener("click", function(){
    img1.style.display="inline";
    img2.style.display="none";
    img3.style.display="none";

    setTimeout(function(){
    img1.style.transform="translateY(0vh)";
    img2.style.transform="translateY(100vh)";
    img3.style.transform="translateY(100vh)";
    },10);
});

div2.addEventListener("click",()=>{
    img1.style.display="none";
    img2.style.display="inline";
    img3.style.display="none";

    setTimeout(function(){
        img2.style.transform="translateY(0vh)";
        img1.style.transform="translateY(100vh)";
        img3.style.transform="translateY(100vh)";
    },10);
});
div3.addEventListener("click", function(){
    img1.style.display="none";
    img2.style.display="none";
    img3.style.display="inline";
    setTimeout(function(){
    img3.style.transform="translateY(0vh)";
    img2.style.transform="translateY(100vh)";
    img1.style.transform="translateY(100vh)";
    },10);
});