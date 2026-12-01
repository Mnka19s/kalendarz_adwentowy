const doors = document.querySelectorAll(".calendar-door");

const modal = document.querySelector("#modal");
const modalDay = document.querySelector("#modal-day");
const modalMessage = document.querySelector("#modal-message");

const closeButton = document.querySelector("#modal-close");
const modalButton = document.querySelector("#modal-button");
const modalOverlay = document.querySelector("#modal-overlay");

// Historia jest zapisywana osobno w przeglądarce każdej osoby.
const savedDays = JSON.parse(
   localStorage.getItem("otwarteOkienkaAdwentowe") || "[]"
);

const openedDays = new Set(savedDays.map(String));


function markAsOpened(door) {
    door.classList.add("opened");

    const icon = door.querySelector(".door-icon");

    if (icon) {
        icon.textContent = "✅";
    }

    door.setAttribute(
        "aria-label",
        `Ponownie otwórz dzień ${door.dataset.day}`
    );
}


function saveOpenedDays() {
    localStorage.setItem(
        "otwarteOkienkaAdwentowe",
        JSON.stringify([...openedDays])
    );
}


function openModal(day, message) {
    modalDay.textContent = `Dzień ${day}`;
    modalMessage.textContent = message;

    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";

    closeButton.focus();
}


function closeModal() {
    modal.classList.add("hidden");
    document.body.style.overflow = "";
}


// Po wejściu na stronę zaznacz wcześniej otwarte okienka.
doors.forEach((door) => {
    if (openedDays.has(door.dataset.day)) {
        markAsOpened(door);
    }

    door.addEventListener("click", () => {
        const isAvailable = door.dataset.available === "true";

        if (!isAvailable) {
            alert(
                "To okienko nie jest jeszcze dostępne. " +
                "Wróć w odpowiednim dniu! 🎄"
            );
            return;
        }

        const day = door.dataset.day;
        const message = door.dataset.message;

        openedDays.add(day);
        saveOpenedDays();
        markAsOpened(door);
        openModal(day, message);
    });
});


closeButton.addEventListener("click", closeModal);
modalButton.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", closeModal);


document.addEventListener("keydown", (event) => {
    if (
        event.key === "Escape" &&
        !modal.classList.contains("hidden")
    ) {
        closeModal();
    }
});