     
     // UI DOM PART
    
     const valentine = {
    state: "start",
    DOM: document.querySelector(".pic"),
    txt: document.querySelector(".para"),
    ys: document.querySelector(".Yes"),

    transition () {
       this.DOM.src = "assets/200.gif"

       let msg = "";
       if (this.state === "start") msg = "YAAYYYYYYY !!!!!";
       else msg = "NOOOOOOOOOO !!!!!!"
       this.txt.textContent = msg;
    
    },
    render() {
        this.DOM.src = "assets/vtine.jpeg";
    }
}
valentine.ys.addEventListener("click", () => {
    valentine.transition();
});
    valentine.render();

    // MOUSE MOVEMENT

const noBtn = document.querySelector(".No");
const yesBtn = document.querySelector(".Yes");

let esp = 0;
noBtn.addEventListener("mouseenter", function () {
    esp ++;

    const x = Math.random() * 300 - 230;
    const y = Math.random() * 100 - 50;

    noBtn.style.transform = `translate(${x}px, ${y}px)`;

    const scale = Math.max (1 + esp * 0.1, 1.6);
    yesBtn.style.transform = `scale(${scale})`;
})