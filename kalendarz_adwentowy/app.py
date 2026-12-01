from datetime import date

from flask import Flask, render_template

app = Flask(__name__)


NIESPODZIANKI = {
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
    24: "Wesołych Świąt! Odpocznij i ciesz się tym dniem 🎅",
}


@app.route("/")
def index():
    dzisiaj = date.today()

    if dzisiaj.month == 12:
        dostepny_dzien = dzisiaj.day

        # 23 grudnia odblokuj również okienko nr 24
        if dzisiaj.day == 23:
            dostepny_dzien = 24
    else:
        dostepny_dzien = 0

    return render_template(
        "index.html",
        niespodzianki=NIESPODZIANKI,
        dostepny_dzien=dostepny_dzien,
        dzisiejsza_data=dzisiaj.strftime("%d.%m.%Y"),
    )


if __name__ == "__main__":
    app.run(debug=True)