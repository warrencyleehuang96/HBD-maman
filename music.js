const backgroundMusic = new Audio(
    "Happy_Birthday_to_You____Kids_Song________BabyBus.mp3"
);

backgroundMusic.loop = true;
backgroundMusic.volume = 0.35;
backgroundMusic.preload = "auto";
backgroundMusic.autoplay = true;

// Reprendre la musique au même endroit
backgroundMusic.addEventListener("loadedmetadata", () => {

    const savedTime = sessionStorage.getItem("birthdayMusicTime");

    if (savedTime) {
        backgroundMusic.currentTime = Number(savedTime);
    }

});

// Sauvegarder la progression de la musique
backgroundMusic.addEventListener("timeupdate", () => {

    sessionStorage.setItem(
        "birthdayMusicTime",
        backgroundMusic.currentTime
    );

});

// Lancer la musique
function startBackgroundMusic() {

    backgroundMusic.play().then(() => {

        document.removeEventListener("click", startBackgroundMusic);
        document.removeEventListener("touchstart", startBackgroundMusic);
        document.removeEventListener("keydown", startBackgroundMusic);

    }).catch(() => {

        // Le navigateur attend une interaction.

    });

}

// Tentative de lancement automatique
startBackgroundMusic();

window.addEventListener("load", startBackgroundMusic);

// Solution si la lecture automatique est bloquée
document.addEventListener("click", startBackgroundMusic);
document.addEventListener("touchstart", startBackgroundMusic);
document.addEventListener("keydown", startBackgroundMusic);

// Sauvegarde avant de changer de page
window.addEventListener("pagehide", () => {

    sessionStorage.setItem(
        "birthdayMusicTime",
        backgroundMusic.currentTime
    );

});