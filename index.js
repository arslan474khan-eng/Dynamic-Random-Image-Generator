const imgContainer = document.querySelector(".image-container");
const btn = document.querySelector(".btn");

btn.addEventListener("click", ()=>{
    imgNum =  8 ;
    addNewImage();
});

function addNewImage() {
    for (let index = 0; index < imgNum; index++) {
        const newImg = document.createElement("img");
        newImg.src = `https://picsum.photos/200/300?random=${Math.floor(Math.random() * 2000)} `;
        imgContainer.appendChild(newImg);
    }


}
