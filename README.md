# Pekarna Trojnit

Predstavitvena spletna stran izmišljene **Pekarne Trojnit** – šolski projekt pri predmetu KIDS (UM FERI, ITK). Stran obiskovalcem predstavi pekarno, njeno ponudbo kruha, peciva in sladic (s sestavinami in alergeni), ekipo ter kontaktne podatke, delovni čas in lokacijo. Stran je samo predstavitvena – spletnega naročanja ni.

Stran je napisana v čistem HTML, CSS in JavaScriptu (brez ogrodij in knjižnic) in se ob vsaki spremembi na veji `main` samodejno objavi na GitHub Pages.

**Objavljena stran:** https://aIe1n.github.io/Pekarna-Trojnit/

## Namestitev in zagon

Projekt ne potrebuje namestitve odvisnosti, prevajanja ali strežnika.

### Možnost 1 – objavljena stran (najhitreje)

Odprite https://aIe1n.github.io/Pekarna-Trojnit/ v poljubnem sodobnem brskalniku (Chrome, Firefox, Edge).

### Možnost 2 – lokalni zagon

Potrebujete [Git](https://git-scm.com/downloads) in spletni brskalnik.

```bash
git clone https://github.com/aIe1n/Pekarna-Trojnit.git
cd Pekarna-Trojnit
```

Nato z dvoklikom odprite `index.html` – stran se odpre v privzetem brskalniku.

*Neobvezno:* v Visual Studio Code namestite razširitev **Live Server**, z desnim klikom na `index.html` izberite **Open with Live Server** in stran se bo ob vsakem shranjevanju samodejno osvežila.

### Objava na GitHub Pages

Objavo izvaja GitHub Action [`.github/workflows/pages.yml`](.github/workflows/pages.yml). Zažene se samodejno ob vsakem pushu na `main`, ki spremeni HTML, CSS ali JS, ročno pa z zavihka **Actions → Objava na GitHub Pages → Run workflow**. V nastavitvah repozitorija mora biti pod **Settings → Pages → Source** izbrano **GitHub Actions**.

### Dokumentacija (LaTeX)

Dokumentacija je v mapi [`dokumentacija/`](dokumentacija/) (`dokumentacija.tex`, prevedena `dokumentacija.pdf` in slike zaslonov). Ponovno jo prevedete z:

```bash
cd dokumentacija
pdflatex dokumentacija.tex
```

ali pa mapo naložite v [Overleaf](https://www.overleaf.com/).

## Podstrani

| Stran | Datoteka | Vsebina |
|-------|----------|---------|
| Domov | `index.html` | predstavitev, izdelki »Danes priporočamo«, novosti |
| Ponudba | `ponudba.html` | 9 izdelkov s sestavinami in alergeni, filter po kategorijah |
| O nas | `o-nas.html` | zgodba pekarne, ekipa, vrednote |
| Kontakt | `kontakt.html` | kontaktni obrazec, podatki, delovni čas, lokacija |

## Struktura repozitorija

```
.
├── index.html, ponudba.html, o-nas.html, kontakt.html
├── css/style.css            skupni slog
├── js/filter.js             filtriranje izdelkov po kategorijah
├── dokumentacija/           LaTeX dokumentacija (.tex, .pdf, slike)
├── sklop-2/                 pregled rešitev, FUNKCIONALNOSTI.md, žični modeli
├── testni-scenariji/        testni scenariji za preizkus strani
├── klm/                     ocene uporabnosti po metodi KLM
├── .github/
│   ├── workflows/pages.yml  GitHub Action za objavo
│   └── CODEOWNERS           lastnik kode (vodja skupine)
└── .gitignore
```

## Glavne funkcionalnosti

Celoten seznam načrtovanih funkcionalnosti je v [FUNKCIONALNOSTI.md](sklop-2/2-funkcionalnosti/FUNKCIONALNOSTI.md).

| ID | Funkcionalnost | Stanje |
|----|----------------|--------|
| F01 | Domača stran s predstavitvijo, priporočenimi izdelki in novostmi | ✅ |
| F02 | Glavna navigacija na vseh podstraneh | ✅ |
| F03 | Pregled ponudbe (9 izdelkov) | ✅ |
| F04 | Filtriranje izdelkov po kategorijah (Vse, Kruh, Pecivo, Sladice) | ✅ |
| F05 | Sestavine in alergeni izdelka | ✅ (na kartici izdelka) |
| F06 | Stran O nas (zgodba, ekipa, vrednote) | ✅ |
| F07 | Delovni čas (stran Kontakt in noga vsake strani) | ✅ |
| F08 | Lokacija na zemljevidu | ⚠️ delno |
| F09 | Kontaktni obrazec z obveznimi polji | ⚠️ delno (`mailto:`) |
| F10 | Telefon in e-pošta s klikom (`tel:`, `mailto:`) | ✅ |
| F11 | Galerija slik | ❌ |
| F12 | Povezave na družbena omrežja | ⚠️ delno |
| F13 | Obvestila in novosti na domači strani | ✅ |

## Znane pomanjkljivosti

- **Kontaktni obrazec** nima strežnika – uporablja `mailto:`, zato ob pošiljanju odpre privzeti e-poštni program. Če ta ni nastavljen, se ob kliku na *Pošlji* ne zgodi nič. Podatki so v sporočilu zapisani kot `ime=…`, `email=…`.
- **Zemljevid** ni vdelan v stran; povezava *Odpri v OpenStreetMap* odpre splošno iskanje »Ljubljana« in ne točnega naslova (naslov je izmišljen).
- **Podrobnosti izdelka** nimajo svoje strani; namesto fotografij izdelkov so prikazane ikone (emoji).
- **Galerija** (F11) ni izdelana.
- Povezavi **Instagram** in **Facebook** vodita na domači strani omrežij, ne na profil pekarne.
- Ponudba je zapisana neposredno v HTML – za spremembo izdelka je treba urediti `ponudba.html`.
- Izbrane kategorije filtra ni mogoče deliti s povezavo (npr. `ponudba.html#sladice`).

## Testiranje

- 📋 **Testni scenariji:** [testni-scenariji/](testni-scenariji/)
- ⏱️ **Ocene uporabnosti po metodi KLM:** [klm/](klm/)

| ID | Testni scenarij | KLM ocena | Predviden čas | Avtor |
|----|-----------------|-----------|---------------|-------|
| TC-01 | [Filtriranje ponudbe in ogled alergenov](testni-scenariji/scenarij-1-filter-ponudbe.md) | [klm-1-filter-ponudbe.md](klm/klm-1-filter-ponudbe.md) | ≈ 11,4 s | @aIe1n |
| TC-02 | [Pošiljanje sporočila prek kontaktnega obrazca](testni-scenariji/scenarij-2-kontaktni-obrazec.md) | [klm-2-kontaktni-obrazec.md](klm/klm-2-kontaktni-obrazec.md) | ≈ 38,8 s | @anej898 |

## Člani skupine

| Ime | GitHub | Vloga |
|-----|--------|-------|
| Alen Zajc | [@aIe1n](https://github.com/aIe1n) | **vodja skupine** |
| Anej Purgaj | [@anej898](https://github.com/anej898) | član |
