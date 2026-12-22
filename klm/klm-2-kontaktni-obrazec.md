# KLM ocena – TC-02: Pošiljanje sporočila prek kontaktnega obrazca

**Avtor:** Anej Purgaj (@anej898)
**Scenarij:** [scenarij-2-kontaktni-obrazec.md](../testni-scenariji/scenarij-2-kontaktni-obrazec.md)

**Predpostavke:** domača stran je že odprta, uporabnik ima roko na miški. Veliko začetnico in znak »?« štejemo kot dva pritiska (Shift + tipka). Časi R so izmerjeni v brskalniku (F12 → Network / Performance) oz. s štoparico (odprtje e-poštnega programa).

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
| 1 | Klik na **Kontakt** v meniju | M + P + BB | 1,35 + 1,1 + 0,2 = **2,65 s** |
| 2 | Nalaganje strani *Kontakt* | R | **0,50 s** |
| 3 | Klik na **Pošlji** pri praznem obrazcu | M + P + BB | 1,35 + 1,1 + 0,2 = **2,65 s** |
| 4 | Prikaz opozorila pri praznem polju | R | **0,10 s** |
| 5 | Klik v polje *Ime in priimek* | M + P + BB | 1,35 + 1,1 + 0,2 = **2,65 s** |
| 6 | Vnos `Ana Novak` (9 znakov + 2× Shift) | H + 11K | 0,4 + 3,08 = **3,48 s** |
| 7 | Tab in vnos `ana.novak` | M + 10K | 1,35 + 2,80 = **4,15 s** |
| 8 | Enter (poskus pošiljanja) | M + K | 1,35 + 0,28 = **1,63 s** |
| 9 | Prikaz opozorila »manjka @« | R | **0,10 s** |
| 10 | Dopis `@gmail.com` (10 znakov) | M + 10K | 1,35 + 2,80 = **4,15 s** |
| 11 | Tab in vnos sporočila (29 znakov + 2× Shift) | M + 32K | 1,35 + 8,96 = **10,31 s** |
| 12 | Klik na **Pošlji** | H + M + P + BB | 0,4 + 1,35 + 1,1 + 0,2 = **3,05 s** |
| 13 | Odprtje e-poštnega programa | R | **2,00 s** |
| 14 | Preverjanje pripravljenega sporočila | M | **1,35 s** |
| | **Skupaj** | 9M + 64K + 4P + 8B + 2H + 4R | **38,77 s** |

## Skupni predvideni čas

**≈ 38,8 s**

## Komentar

Največ časa vzame **tipkanje (64 × K = 17,9 s, ≈ 46 %)**, sam vnos sporočila (korak 11) pa je najdaljši posamezni korak z 10,3 s. Opazen je tudi čas, izgubljen zaradi napak (koraki 3, 4, 8 in 9, skupaj ≈ 4,5 s), saj uporabnik za napako izve šele, ko poskusi poslati obrazec. Dodatno zamudo (≈ 2 s) povzroči odpiranje zunanjega e-poštnega programa zaradi `mailto:`.

**Predlog izboljšave:** nad polje *Sporočilo* dodamo **spustni seznam »Zadeva«** z najpogostejšimi vprašanji (npr. *Alergeni in brezglutenski izdelki*, *Naročilo za praznik*, *Pohvala ali pritožba*). Uporabnik namesto tipkanja izbere zadevo z dvema klikoma (M + P + BB + P + BB ≈ 3,85 s) in sporočilo le po želji dopolni, kar pri tipičnem vprašanju prihrani ≈ 6 s.
