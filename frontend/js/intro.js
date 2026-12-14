const logo = document.getElementById("typed-logo");
const intro = document.getElementById("intro");

const word = "Lumiq";

let index = 0;

function typeLogo() {

    if (index < word.length) {

        logo.textContent += word.charAt(index);

        index++;

        setTimeout(typeLogo, 250);

    }

    else {

        showTagline();

    }

}

function showTagline() {

    const tagline = document.createElement("p");

    tagline.className = "intro-tagline";

    tagline.textContent = "Illuminate Every Startup Decision";

    intro.appendChild(tagline);

    setTimeout(() => {

        intro.classList.add("hide");

    }, 1300);

}

window.addEventListener("load", () => {

    setTimeout(typeLogo, 500);

});