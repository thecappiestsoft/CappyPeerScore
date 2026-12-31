# CappyPeerScore – ocena wkładu w pracę grupy

🌐 **Opis, zrzuty ekranu i wskazówki dla nauczycieli:** [CappyPeerScore na CappySoft.pl](https://cappysoft.pl/2026/12/25/cappypeerscore/)

**Aplikacja: https://app.cappysoft.pl/CappyPeerScore/**

Narzędzie dla nauczyciela. Po projekcie każda osoba rozdziela pulę punktów między członków swojej grupy, także dla siebie. Program liczy wkład każdej osoby i podpowiada ocenę indywidualną.

Otwórz `index.html` w przeglądarce. Nie trzeba niczego instalować ani zakładać konta. Aplikacja działa po polsku i po angielsku.

## Co jest w środku

- **Grupy:** z CappyGroupMaker, z pliku CSV, losowo albo ręcznie.
- **Stanowisko dla uczniów:** uczniowie podchodzą po kolei, wybierają siebie albo wpisują kod, rozdzielają punkty i odpowiadają na pytania. Po zapisie ekran się czyści. Wyjście można zabezpieczyć PIN-em.
- **Ankiety na kartkach:** z kodem zamiast imienia, po dwie na stronie A4, z szybkim wpisywaniem.
- **Wyniki:** współczynnik wkładu, ocena do ręcznej poprawki, tabela „kto komu ile dał”, sygnały (wysoka lub niska samoocena, rozbieżne opinie, wszystko po równo), CSV.
- **Kartki dla uczniów:** wynik bez informacji, kto ile dał.
- **Rzutnik:** zasady uczciwego oceniania.

## Jak liczony jest współczynnik

1,00 to średni wkład w grupie. Punkty od innych są przeliczane bez punktów, które oceniający dał sobie, dlatego zawyżona samoocena nikomu nie zabiera. Samoocena liczy się w połowie (można to zmienić). Współczynnik ma granice, domyślnie 0,8–1,2. Ocena to ocena grupy razy współczynnik, zaokrąglona.

## Dane uczniów

Punkty i odpowiedzi zostają w przeglądarce na tym komputerze. Nic nie jest wysyłane. Na inny komputer dane przenosi się plikiem, który można zabezpieczyć hasłem (AES-GCM). „Sesja tymczasowa” nie zostawia niczego po zamknięciu karty przeglądarki. PIN stanowiska pilnuje przycisku wyjścia, ale nie zastępuje blokady komputera.

Lista klasy (format `KapiRoster`) jest wspólna dla narzędzi Kapi otwieranych pod tym samym adresem.

## Testy

    node tools/test.js
    node tools/przegladarka.js

Drugi wymaga Chrome. `node tools/ogladanie.js` zapisuje zrzuty ekranów w `tools/out`.

Licencja MIT. © 2026 [CappySoft.pl](https://cappysoft.pl/)

## Program na Windows, macOS i Linux

Gotowe wersje, które działają bez internetu i przeglądarki, są w [wydaniach](https://github.com/thecappiestsoft/CappyPeerScore/releases/latest). Nie mają płatnego podpisu, więc przy pierwszym uruchomieniu system pokaże ostrzeżenie.

Buduje je GitHub Actions z folderu [`desktop/`](desktop): podnieś wersję w `desktop/package.json`, scal zmianę i dodaj tag z tym samym numerem, np. `v1.0.1`. Paczki trafią do szkicu wydania.
