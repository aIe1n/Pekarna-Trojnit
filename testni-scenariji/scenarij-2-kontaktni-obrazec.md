# Testni scenarij 2: Pošiljanje sporočila prek kontaktnega obrazca

| Polje | Vrednost |
|---|---|
| **ID testa** | TC-02 |
| **Naslov** | Preverjanje obveznih polj in pošiljanje sporočila prek kontaktnega obrazca |
| **Avtor** | Anej Purgaj (@anej898) |
| **Datum** | 19. 12. 2026 |
| **Funkcionalnost** | F09 Pošiljanje sporočila prek obrazca |
| **Prioriteta** | Visoka |

## Namen

Preverjamo, ali kontaktni obrazec na strani *Kontakt* zavrne prazna polja in napačen e-poštni naslov ter ali ob pravilno izpolnjenem obrazcu pripravi sporočilo za pekarno v e-poštnem programu.

## Predpogoji

1. Računalnik z dostopom do interneta in spletni brskalnik (Google Chrome, Firefox ali Edge, zadnja različica).
2. **Nastavljen privzeti e-poštni program** (npr. Outlook, Thunderbird ali Pošta v Windows). Obrazec uporablja povezavo `mailto:`, zato brez e-poštnega programa sporočila ni mogoče pripraviti.
3. V brskalniku je odprta domača stran **https://aIe1n.github.io/Pekarna-Trojnit/**.
4. Testni podatki:
   - Ime in priimek: `Ana Novak`
   - Napačen e-poštni naslov: `ana.novak`
   - Pravilen e-poštni naslov: `ana.novak@gmail.com`
   - Sporočilo: `Ali imate brezglutenski kruh?`

## Koraki izvedbe

| # | Korak | Pričakovano po koraku |
|---|---|---|
| 1 | V glavnem meniju na vrhu strani kliknite povezavo **Kontakt**. | Odpre se stran *Kontakt* z obrazcem »Pošljite sporočilo«. |
| 2 | Ne da bi karkoli vpisali, kliknite gumb **Pošlji**. | Sporočilo se ne pošlje. Pri polju *Ime in priimek* se prikaže opozorilo brskalnika (npr. »Izpolnite to polje.«). |
| 3 | Kliknite v polje **Ime in priimek** in vpišite `Ana Novak`. | Besedilo je vpisano v polje. |
| 4 | Pritisnite tipko **Tab**, v polje **E-poštni naslov** vpišite `ana.novak` in pritisnite **Enter**. | Sporočilo se ne pošlje. Pri e-poštnem naslovu se prikaže opozorilo, da manjka znak »@«. |
| 5 | Kazalec ostane v polju **E-poštni naslov** – na konec vpisanega besedila dopišite `@gmail.com`. | V polju piše `ana.novak@gmail.com`. |
| 6 | Pritisnite **Tab** in v polje **Sporočilo** vpišite `Ali imate brezglutenski kruh?`. | Besedilo je vpisano v polje. |
| 7 | Z miško kliknite gumb **Pošlji**. | Brskalnik odpre privzeti e-poštni program (lahko vpraša za dovoljenje – potrdite). |
| 8 | V e-poštnem programu preverite novo sporočilo. | Glej pričakovani rezultat. |

## Pričakovani rezultat

- Obrazec **ne dovoli** pošiljanja s praznimi polji ali z e-poštnim naslovom brez znaka »@«.
- Po kliku na **Pošlji** pri pravilno izpolnjenem obrazcu se v e-poštnem programu odpre novo sporočilo:
  - prejemnik: **info@pekarna-trojnit.si**,
  - v telesu sporočila so vpisani podatki: `ime=Ana Novak`, `email=ana.novak@gmail.com`, `sporocilo=Ali imate brezglutenski kruh?`.
- Stran *Kontakt* v brskalniku ostane odprta.

> Opomba: sporočila v tem testu **ne pošljite**, ampak ga v e-poštnem programu le preverite in zaprite.

## Rezultat izvedbe (izpolni izvajalec)

| Izvajalec | Datum | Brskalnik / e-poštni program | Dejanski rezultat | Status (USPEL / NI USPEL) |
|---|---|---|---|---|
| | | | | |
