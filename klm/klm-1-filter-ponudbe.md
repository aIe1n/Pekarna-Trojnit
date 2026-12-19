# KLM ocena – TC-01: Filtriranje ponudbe in ogled alergenov

**Avtor:** Alen Zajc (@aIe1n)
**Scenarij:** [scenarij-1-filter-ponudbe.md](../testni-scenariji/scenarij-1-filter-ponudbe.md)

**Predpostavke:** domača stran je že odprta, uporabnik ima roko na miški. Scenarij se izvaja samo z miško, zato ni operatorjev K in H. Izdelki v kategoriji *Sladice* so vidni brez pomikanja. Časi R so izmerjeni v brskalniku (F12 → Network / Performance).

| Operator | Pomen | Čas |
|---|---|---|
| K | pritisk tipke | 0,28 s |
| P | premik miške na cilj | 1,1 s |
| B | pritisk ali spust gumba miške (klik = BB = 0,2 s) | 0,1 s |
| H | premik roke med miško in tipkovnico | 0,4 s |
| M | miselna priprava | 1,35 s |
| R | odziv sistema | izmerjeno |

## Tabela

| # | Korak | Operatorji | Čas |
|---|---|---|---|
| 1 | Klik na **Ponudba** v meniju | M + P + BB | 1,35 + 1,1 + 0,2 = **2,65 s** |
| 2 | Nalaganje strani *Ponudba* | R | **0,50 s** |
| 3 | Klik na gumb **Sladice** | M + P + BB | 1,35 + 1,1 + 0,2 = **2,65 s** |
| 4 | Filtriranje izdelkov (JavaScript) | R | **0,10 s** |
| 5 | Iskanje kartice *Orehova potica* med 3 izdelki | M | **1,35 s** |
| 6 | Branje vrstice *Alergeni* | M | **1,35 s** |
| 7 | Klik na gumb **Vse** | M + P + BB | 1,35 + 1,1 + 0,2 = **2,65 s** |
| 8 | Ponoven prikaz vseh izdelkov | R | **0,10 s** |
| | **Skupaj** | 5M + 3P + 6B + 4R | **11,35 s** |

## Skupni predvideni čas

**≈ 11,4 s**

## Komentar

Največ časa vzamejo **miselne priprave (M), skupaj 6,75 s (≈ 59 %)**. Najdražji so trije kliki z odločanjem (koraki 1, 3 in 7, po 2,65 s), saj mora uporabnik najprej na drugo stran in šele tam izbrati kategorijo. Sam filter je hiter (≈ 0,1 s), ker deluje brez ponovnega nalaganja strani.

**Predlog izboljšave:** kategorije naj bodo dostopne **že z domače strani**. Kartice v razdelku *Danes priporočamo* in povezave v meniju naj vodijo neposredno na filtrirano ponudbo (npr. `ponudba.html#sladice`), skripta `js/filter.js` pa ob nalaganju prebere `#sladice` iz naslova in sama izbere kategorijo. Tako odpade korak 3 (−2,65 s, ≈ 23 %).
