# Testni scenarij 1: Filtriranje ponudbe

| | |
|---|---|
| ***ID*** | TC-01 |
| ***Naslov*** | Filtriranje ponudbe po kategoriji *Sladice* in ogled alergenov |
| ***Avtor*** | Alen Zajc (@aIe1n) |
| ***Namen*** | Preverimo, ali gumbi za kategorije na strani *Ponudba* prikažejo samo izdelke izbrane kategorije, ali gumb *Vse* spet prikaže vse izdelke in ali so pri izdelku vidni alergeni. |
| ***Predpogoji*** | 1. Odprt spletni brskalnik (Chrome, Firefox ali Edge) z vklopljenim JavaScriptom.<br>2. Odprta domača stran https://aIe1n.github.io/Pekarna-Trojnit/ (ali lokalno `index.html`, glej README).<br>3. Testni podatki: na strani *Ponudba* je 9 izdelkov (3 kruhi, 3 peciva, 3 sladice); *Orehova potica* je v kategoriji *Sladice*. |
| ***Koraki*** | 1. V glavnem meniju na vrhu strani kliknite **Ponudba**.<br>2. Pod uvodnim besedilom kliknite gumb **Sladice**.<br>3. Preštejte prikazane kartice izdelkov.<br>4. Na kartici **Orehova potica** preberite vrstico *Alergeni*.<br>5. Kliknite gumb **Vse**. |
| ***Pričakovani rezultat*** | Po kliku na **Sladice** so prikazani natanko 3 izdelki: *Jabolčni zavitek*, *Orehova potica* in *Krof z marmelado*; gumb *Sladice* je označen kot izbran. Pri *Orehovi potici* piše »Alergeni: gluten, mleko, jajca, oreščki«. Po kliku na **Vse** je spet prikazanih vseh 9 izdelkov. Stran se med filtriranjem ne osveži. |
