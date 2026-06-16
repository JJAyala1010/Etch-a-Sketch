const mainBox = document.querySelector(".container");
const fragment = document.createDocumentFragment();


for (let i = 0; i < 256; i++) {
    let para = document.createElement("div");

    para.classList.add("Bob");
    para.textContent = "Hello";
    const computedStyle = window.getComputedStyle(para);
    const originalColor = computedStyle.backgroundColor;

    para.addEventListener('mouseenter', () => {
        para.style.backgroundColor = "yellow";
    });

    para.addEventListener('mouseleave', () => {
        para.style.backgroundColor = originalColor;
    });


    fragment.appendChild(para);
}

mainBox.appendChild(fragment)

