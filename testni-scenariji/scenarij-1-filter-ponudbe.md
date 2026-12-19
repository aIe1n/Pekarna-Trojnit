# Testni scenarij 1: Filtriranje ponudbe in ogled alergenov

| Polje | Vrednost |
|---|---|
| **ID testa** | TC-01 |
| **Naslov** | Filtriranje ponudbe po kategoriji *Sladice* in branje alergenov izdelka |
| **Avtor** | Alen Zajc (@aIe1n) |
| **Datum** | 19. 12. 2026 |
| **Funkcionalnost** | F03 Pregled ponudbe, F04 Filtriranje izdelkov po kategorijah |
| **Prioriteta** | Srednja |

## Namen

Preverjamo, ali gumbi za kategorije na strani *Ponudba* pravilno filtrirajo izdelke (prikažejo samo izdelke izbrane kategorije in ponovno vse izdelke) in ali so pri izdelku vidne sestavine in alergeni.

## Predpogoji

1. Računalnik z dostopom do interneta in spletni brskalnik (Google Chrome, Firefox ali Edge, zadnja različica) z vklopljenim JavaScriptom.
2. V brskalniku je odprta domača stran **https://aIe1n.github.io/Pekarna-Trojnit/**
   (ali lokalno odprt `index.html` – glej [README](../README.md#namestitev-in-zagon)).
3. Okno brskalnika je povečano čez cel zaslon.
4. Testni podatki: na strani *Ponudba* je 9 izdelkov (3 kruhi, 3 peciva, 3 sladice); izdelek **Orehova potica** je v kategoriji *Sladice*.

## Koraki izvedbe

| # | Korak | Pričakovano po koraku |
|---|---|---|
| 1 | V glavnem meniju na vrhu strani kliknite povezavo **Ponudba**. | Odpre se stran z naslovom »Naša ponudba«. Povezava *Ponudba* v meniju je označena kot aktivna. |
| 2 | Pod uvodnim besedilom kliknite gumb **Sladice**. | Gumb *Sladice* je označen kot izbran, gumb *Vse* ni več označen. |
| 3 | Preštejte prikazane kartice izdelkov. | Prikazani so natanko 3 izdelki: *Jabolčni zavitek*, *Orehova potica*, *Krof z marmelado*. |
| 4 | Na kartici **Orehova potica** preberite vrstico *Alergeni*. | Piše: »gluten, mleko, jajca, oreščki«. |
| 5 | Kliknite gumb **Vse**. | Ponovno je prikazanih vseh 9 izdelkov, gumb *Vse* je označen kot izbran. |

## Pričakovani rezultat

- Po kliku na **Sladice** so vidne samo 3 sladice, izdelki iz kategorij *Kruh* in *Pecivo* so skriti.
- Kartica **Orehova potica** prikazuje ime, opis, sestavine in alergene **gluten, mleko, jajca, oreščki**.
- Po kliku na **Vse** je spet vidnih vseh 9 izdelkov.
- Stran se med filtriranjem ne osveži (filter deluje takoj, brez ponovnega nalaganja).

## Rezultat izvedbe (izpolni izvajalec)

| Izvajalec | Datum | Brskalnik | Dejanski rezultat | Status (USPEL / NI USPEL) |
|---|---|---|---|---|
| | | | | |
