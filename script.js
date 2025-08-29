// Menu Mobile
const btnMobile = document.getElementById('btn-mobile')

function toggleMenu() {
    const nav = document.getElementById("nav");
    nav.classList.toggle('active')
}

btnMobile.addEventListener('click', toggleMenu)


function preloader() {
    // Remover preloader após a animação
    window.addEventListener('load', () => {
        const preloader = document.getElementById('preloader');
        setTimeout(() => {
            preloader.classList.add('fade-out');
        setTimeout(() => preloader.remove(), 800);
        }, 5000); // tempo da animação
    });
}
preloader();

function animarEntrada() {
    const revelarBottom = {
        distance: "50px",
        origin: "bottom",
        duration: 1000,
        reset: true,
    };

    ScrollReveal().reveal(".js-estrela-avaliacao", {
        ...revelarBottom,
    });

    ScrollReveal().reveal(".js-chamada-titulo", {
        ...revelarBottom,
        delay: 200,
    });

    ScrollReveal().reveal(".js-chamada-subtitulo", {
        ...revelarBottom,
        delay: 400,
    });

    ScrollReveal().reveal(".js-chamada-btn", {
        ...revelarBottom,
        delay: 600,
    });

    ScrollReveal().reveal(".js-imagens-container", {
        ...revelarBottom,
        origin: "left",
    });
    ScrollReveal().reveal(".js-descrição-texto-estrelas", {
        ...revelarBottom,
        origin: "right",
    });
    ScrollReveal().reveal(".js-chamada-titulo2",  {
        ...revelarBottom,
        origin: "right",
        delay: 200,
    });
    ScrollReveal().reveal(".js-tag", {
        ...revelarBottom,
        origin: "right",
        delay: 300,
    });
    ScrollReveal().reveal(".js-preco", {
        ...revelarBottom,
        origin: "right",
        delay: 400,
    });
    ScrollReveal().reveal(".js-texto1", {
        ...revelarBottom,
        origin: "right",
        delay: 500,
    });
    ScrollReveal().reveal(".js-add-carrinho", {
        ...revelarBottom,
        origin: "bottom",
        delay: 600,
    });
    ScrollReveal().reveal(".js-espec-imagens", {
        ...revelarBottom,
        origin: "left",
        delay: 500,
    });
    ScrollReveal().reveal(".js-spec-card-sub", {
        ...revelarBottom,
        delay: 400,
    });
    ScrollReveal().reveal(".js-spec-card-parag", {
        ...revelarBottom,
        delay: 500,
    });
    ScrollReveal().reveal(".js-ass-par", {
        ...revelarBottom,
        origin:"left",
        delay: 200,
    });

    ScrollReveal().reveal(".js-produto-left", {
        ...revelarBottom,
        origin: "left",
        delay: 400,
    });
    ScrollReveal().reveal(".js-produto-right", {
        ...revelarBottom,
        origin: "right",
        delay: 400,
    });

}
animarEntrada();


function slide() {

    const prevButton = document.getElementById("prev");
    const nextButton = document.getElementById("next");
    const depoimentos = document.querySelectorAll(".depoimentos-container");
    const dots = document.querySelectorAll(".dot");
    const list = document.querySelector(".depoimentos");

    let active = 0;
    const total = depoimentos.length;
    let timer;

    function update(direction) {
        depoimentos.forEach((item) => {
            item.classList.remove("active");
        });
        dots.forEach((dot) => {
            dot.classList.remove("active");
        });

        if (direction > 0) {
            active = active + 1;
            if (active === total) {
            active = 0;
            }
        } else if (direction < 0) {
            active = active - 1;
            if (active < 0) {
            active = total - 1;
            }
        }

        depoimentos[active].classList.add("active");
        dots[active].classList.add("active");
    }

    clearInterval(timer);
    timer = setInterval(() => {
        update(1);
    }, 5000);

    prevButton.addEventListener("click", function () {
        update(-1);
    });

    nextButton.addEventListener("click", function () {
        update(1);
    });
}
slide()


function patineteCores() {

    const scootersLeft = document.querySelectorAll(".scooter1");
    const checksLeft = document.querySelectorAll(".js-radio1");
    const scootersRight = document.querySelectorAll(".scooter2");
    const checksRight = document.querySelectorAll(".js-radio2");

    if(scootersLeft.length && checksLeft.length) {
        function ativarTab(index) {
            scootersLeft.forEach((scooter) => {
                scooter.classList.remove('active')
            })
            scootersLeft[index].classList.add("active");
        }

        checksLeft.forEach((chackbox, index) => {
            chackbox.addEventListener('click', function() {
                ativarTab(index)
            })
        });
    }

    if(scootersRight.length && checksRight.length) {
        function ativarTab(index) {
            scootersRight.forEach((scooter) => {
                scooter.classList.remove('active')
            })
            scootersRight[index].classList.add("active");
        }

        checksRight.forEach((chackbox, index) => {
            chackbox.addEventListener('click', function() {
                ativarTab(index)
            })
        });
    }
}
patineteCores()