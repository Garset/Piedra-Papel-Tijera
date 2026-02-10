const gameContainer = document.querySelector(".container");
const userResult = document.querySelector(".user-result img");
const cpuResult = document.querySelector(".cpu-result img");
const result = document.querySelector(".result");
const optionImages = document.querySelectorAll(".option-image");

optionImages.forEach((image, index) => {
    image.addEventListener("click", () => {
        image.classList.add("active");

        userResult.src = cpuResult.src = "Piedra.png";
        result.textContent = "Espera...";

        optionImages.forEach((img, i) => {
            if (i !== index) img.classList.remove("active");
        });

        gameContainer.classList.add("start");

        setTimeout(() => {
            gameContainer.classList.remove("start");

            userResult.src = image.querySelector("img").src;

            const randomNumber = Math.floor(Math.random() * 3);
            const cpuImages = ["Piedra.png", "Papel.png", "Tijera.png"];
            cpuResult.src = cpuImages[randomNumber];

            const cpuValue = ["R", "P", "S"][randomNumber];
            const userValue = ["R", "P", "S"][index];

            const outcomes = {
                RR: "Empate",
                RP: "Cpu",
                RS: "Usuario",
                PP: "Empate",
                PR: "Usuario",
                PS: "Cpu",
                SS: "Empate",
                SR: "Cpu",
                SP: "Usuario"
            };

            const winner = outcomes[userValue + cpuValue];

            result.textContent =
                userValue === cpuValue ? "Empate" : `${winner} gana!!`;
        }, 1500);
    });
});
