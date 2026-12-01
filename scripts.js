
// ========================================
// 24 NIESPODZIANKI KALENDARZA
// ========================================

const surprises = {
    1: "Zapisz trzy najważniejsze cele zawodowe na ten miesiąc 🎯",
    2: "Zrób 10-minutową przerwę bez telefonu i komputera ☕",
    3: "Napisz komuś z pracy szczerą, pozytywną wiadomość 💌",
    4: "Uporządkuj pulpit komputera albo folder Pobrane 🗂️",
    5: "Zakończ dziś pracę o zaplanowanej godzinie ⏰",
    6: "Mikołajkowy bonus: zjedz coś słodkiego bez wyrzutów sumienia 🍫",
    7: "Zapisz jedną rzecz, której ostatnio nauczyłaś się w pracy 💡",
    8: "Zaplanuj jedno zadanie, które ułatwi Ci kolejny tydzień 📅",
    9: "Ubierz dziś coś czerwonego i wprowadź świąteczny klimat ❤️",
    10: "Zrób 15-minutowy spacer po zakończeniu pracy 🚶",
    11: "Podziękuj osobie, która ostatnio pomogła Ci w pracy 🤝",
    12: "Wybierz jedną czynność, którą można uprościć lub zautomatyzować ⚙️",
    13: "Wypij zimową herbatę z dala od służbowych powiadomień 🫖",
    14: "Zapisz jedno zawodowe osiągnięcie z mijającego roku 🏆",
    15: "Naucz się jednego nowego skrótu lub triku w Excelu, SQL albo Pythonie 💻",
    16: "Zarezerwuj 30 minut na rozwój bez spotkań i wiadomości 📚",
    17: "Usuń lub zarchiwizuj pięć niepotrzebnych wiadomości albo plików 🧹",
    18: "Zapisz trzy rzeczy, za które jesteś dziś wdzięczna/y ✨",
    19: "Przejdź się i zobacz świąteczne iluminacje bez sprawdzania poczty 🎄",
    20: "Zastanów się, które zadanie możesz delegować lub omówić z zespołem 👥",
    21: "Zapisz jedną kompetencję, którą chcesz rozwinąć w przyszłym roku 🌱",
    22: "Zrób wieczór bez telefonu 📵",
    23: "Zapisz swoje trzy największe sukcesy zawodowe z mijającego roku 🌟",
    24: "Wesołych Świąt! Odpocznij i ciesz się tym dniem 🎅"
};


// ========================================
// ELEMENTY STRONY
// ========================================

const calendar = document.querySelector("#calendar");
const currentDate = document.querySelector("#current-date");

const modal = document.querySelector("#modal");
const modalDay = document.querySelector("#modal-day");
const modalMessage = document.querySelector("#modal-message");

const closeButton = document.querySelector("#modal-close");
const modalButton = document.querySelector("#modal-button");
const modalOverlay = document.querySelector("#modal-overlay");


// Sprawdzenie elementów HTML
if (
    !calendar ||
    !currentDate ||
    !modal ||
    !modalDay ||
    !modalMessage ||
    !closeButton ||
    !modalButton ||
    !modalOverlay
) {
    throw new Error("Nie znaleziono wymaganego elementu HTML.");
}


// ========================================
// AKTUALNA DATA
// ========================================

const today = new Date();

const day = today.getDate();
const month = today.getMonth() + 1;

currentDate.textContent = today.toLocaleDateString("pl-PL");


// ========================================
// DOSTĘPNOŚĆ OKIENEK
// ========================================

let availableDay = 0;

if (month === 12) {
    availableDay = day;

    // 23 grudnia odblokowuje również okienko 24
    if (day === 23) {
        availableDay = 24;
    }
}


// ========================================
// HISTORIA OTWARTYCH OKIENEK
// ========================================

let savedDays = [];

try {
    savedDays = JSON.parse(
        localStorage.getItem("otwarteOkienkaAdwentowe") || "[]"
    );

    if (!Array.isArray(savedDays)) {
        savedDays = [];
    }

} catch (error) {
    savedDays = [];
}

const openedDays = new Set(savedDays.map(String));


// ========================================
// ZAPISYWANIE HISTORII
// ========================================

function saveOpenedDays() {
    try {
        localStorage.setItem(
            "otwarteOkienkaAdwentowe",
            JSON.stringify([...openedDays])
        );

    } catch (error) {
        console.warn(
            "Nie udało się zapisać historii okienek.",
            error
        );
    }
}


// ========================================
// OZNACZANIE OTWARTEGO OKIENKA
// ========================================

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


// ========================================
// GENEROWANIE 24 OKIENEK
// ========================================

for (let i = 1; i <= 24; i++) {

    const door = document.createElement("button");

    door.className = "calendar-door";
    door.type = "button";
    door.dataset.day = i;

    const isAvailable = i <= availableDay;

    if (!isAvailable) {
        door.classList.add("locked");
    }

    door.dataset.available = String(isAvailable);

    door.setAttribute(
        "aria-label",
        `Otwórz dzień ${i}`
    );

    door.innerHTML = `
        <span class="door-number">${i}</span>
        <span class="door-icon">
            ${isAvailable ? "🎁" : "🔒"}
        </span>
    `;

    // Przywrócenie wcześniej otwartych okienek
    if (openedDays.has(String(i))) {
        markAsOpened(door);
    }

    // Obsługa kliknięcia
    door.addEventListener("click", () => {

        if (door.dataset.available !== "true") {

            alert(
                "To okienko nie jest jeszcze dostępne. Wróć w odpowiednim dniu! 🎄"
            );

            return;
        }

        openedDays.add(String(i));

        saveOpenedDays();

        markAsOpened(door);

        openModal(i, surprises[i]);

    });

    calendar.appendChild(door);
}


// ========================================
// OTWIERANIE NIESPODZIANKI
// ========================================

function openModal(day, message) {

    modalDay.textContent = `Dzień ${day}`;

    modalMessage.textContent = message;

    modal.classList.remove("hidden");

    document.body.style.overflow = "hidden";

    closeButton.focus();
}


// ========================================
// ZAMYKANIE NIESPODZIANKI
// ========================================

function closeModal() {

    modal.classList.add("hidden");

    document.body.style.overflow = "";

}


// Przyciski zamykania
closeButton.addEventListener("click", closeModal);

modalButton.addEventListener("click", closeModal);

modalOverlay.addEventListener("click", closeModal);


// Zamykanie klawiszem Escape
document.addEventListener("keydown", (event) => {

    if (
        event.key === "Escape" &&
        !modal.classList.contains("hidden")
    ) {
        closeModal();
    }

});
