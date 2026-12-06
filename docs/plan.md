# Book Discovery App – Plan de proiect

Proiectul 10 din lista de teme pentru anul III. Scris marți, 1 decembrie 2026, înainte de implementare.

## 1. Ideea inițială

**Problema:** uiți ușor ce cărți vrei să citești, pe care o citești acum și ce ți s-a părut despre cele terminate.

**Utilizatori:** studenți și cititori care vor să găsească cărți și să țină o listă de lectură simplă.

**Obiective:**
- căutarea cărților după titlu, autor sau subiect și parcurgerea rezultatelor pagină cu pagină
- pagina unei cărți, cu copertă, autori, anul primei publicări, descriere și ediții
- o listă de lectură în care fiecare carte are un status, o notă și o notiță personală

**De ce am ales proiectul:** rezultatele de la Open Library sunt multe și nu întotdeauna complete, deci exersez parametri de căutare, paginare, conținut de rezervă și transformarea răspunsurilor mari ale API-ului într-un model intern mai mic. Lista de lectură e un motiv bun pentru Context și `useReducer`.

## 2. Scope

**Obligatoriu:**
- căutare după titlu, autor sau subiect, cu rezultate paginate
- carduri cu copertă, titlu, autori și anul primei publicări
- pagina unei cărți: copertă, titlu, autori, anul primei publicări, descriere, subiecte și lista edițiilor
- adăugarea unei cărți în lista de lectură și scoaterea ei
- trei statusuri: Vreau să citesc, Citesc, Terminată
- notă (1–5 stele) și o notiță personală pentru fiecare carte salvată, păstrate în localStorage
- copertă de rezervă când cartea nu are copertă; text de rezervă când lipsește descrierea sau anul
- stări de încărcare, rezultat gol și eroare pentru fiecare cerere
- pagină „nu există” pentru rute necunoscute și pentru id-uri de cărți inexistente

**Opțional (doar dacă rămâne timp):**
- filtrarea listei de lectură după status
- sortarea listei după titlu sau notă

**Exclus intenționat:**
- conturi, autentificare sau partajarea listei cu alți utilizatori
- citirea cărților online sau împrumutul lor
- backend sau bază de date (lista rămâne în localStorage)
- un al doilea API

## 3. Parcursul utilizatorului

1. Utilizatorul deschide pagina principală, alege „Autor” și scrie „Tolkien”.
2. Rezultatele apar sub formă de carduri; cât timp se încarcă, se vede un indicator de încărcare.
3. Navighează prin paginile de rezultate și deschide o carte.
4. Pe pagina cărții citește descrierea, se uită la ediții și adaugă cartea în listă cu statusul „Vreau să citesc”.
5. Merge pe pagina Lista mea, schimbă statusul în „Citesc”, dă 4 stele și scrie o notiță scurtă.
6. Mai târziu, marchează cartea ca „Terminată” sau o scoate din listă.
7. Când revine mai târziu, lista de lectură e tot acolo.

## 4. Structura aplicației

**Rute:**

| Cale | Pagină | Rol |
|---|---|---|
| `/` | `SearchPage` | formularul de căutare, rezultatele, paginarea |
| `/books/:id` | `BookPage` | detaliile unei cărți (work), edițiile, adăugarea în listă |
| `/reading-list` | `ReadingListPage` | cărțile salvate, cu status, notă și notiță |
| `*` | `NotFoundPage` | mesaj și link înapoi la pagina principală |

Tipul căutării, textul căutat și numărul paginii se păstrează în URL (`/?type=author&q=tolkien&page=2`) cu `useSearchParams`. Așa, după ce deschizi o carte, butonul Back din browser te întoarce la aceleași rezultate.

**Structura folderelor:**

```
src/
├── api/
│   └── openLibrary.js        # requests to Open Library + response normalising
├── components/
│   ├── Layout.jsx            # AppBar, navigation, <Outlet />
│   ├── SearchForm.jsx        # controlled search form (type + text)
│   ├── BookCard.jsx          # one search result
│   ├── BookCover.jsx         # cover with fallback
│   └── ReadingListItem.jsx   # one saved book: status, rating, note
├── context/
│   └── ReadingListContext.jsx  # reading list state (useReducer) + useReadingList
├── hooks/
│   ├── useFetch.jsx
│   └── useLocalStorage.jsx
├── pages/
│   ├── SearchPage.jsx
│   ├── BookPage.jsx
│   ├── ReadingListPage.jsx
│   └── NotFoundPage.jsx
├── theme.js
├── App.jsx                   # BrowserRouter + routes
└── main.jsx                  # entry point, ThemeProvider, CssBaseline
```

**Starea partajată:**
- `ReadingListContext`: lista de lectură, citită și modificată din `BookPage` și din `ReadingListPage`. Folosește `useReducer` și salvează în localStorage prin `useLocalStorage`.

## 5. Modelul de date

**Carte** (modelul intern pentru un rezultat al căutării):

```js
{
  id: 'OL27448W',                  // from key '/works/OL27448W'
  title: 'The Lord of the Rings',
  authors: ['J.R.R. Tolkien'],     // may be empty
  year: 1954,                      // may be null
  coverId: 14625765,               // may be null
  editionCount: 253
}
```

**Detaliile cărții** (modelul intern pentru pagina cărții):

```js
{
  id: 'OL27448W',
  title: 'The Lord of the Rings',
  authors: ['J.R.R. Tolkien'],
  firstPublished: '1954',          // may be empty
  description: '...',              // may be empty
  subjects: ['Fantasy fiction', '...'],
  coverId: 14625765,               // may be null
  editions: [
    { id: 'OL58959679M', title: 'O Senhor dos Anéis', publisher: 'HarperCollins', date: '20 dezembro 2021', language: 'por' }
  ]
}
```

Valorile care lipsesc primesc un text de rezervă la afișare: „Autor necunoscut”, „An necunoscut”, „Nu există descriere” și o copertă de rezervă.

**Carte din lista de lectură** (salvată în localStorage):

```js
{
  id: 'OL27448W',
  title: 'The Lord of the Rings',
  authors: ['J.R.R. Tolkien'],
  coverId: 14625765,
  status: 'want',                  // 'want' | 'reading' | 'finished'
  rating: null,                    // null or 1–5
  note: ''
}
```

**Relații:** lista de lectură are mai multe cărți; o carte poate apărea o singură dată în listă.

**Reguli de validare:**
- textul căutat: obligatoriu, minimum 2 caractere după eliminarea spațiilor de la capete
- tipul căutării: titlu, autor sau subiect
- statusul: una dintre cele trei valori
- nota: număr întreg de la 1 la 5 sau fără notă
- notița: maximum 500 de caractere
- o carte care e deja în listă nu mai poate fi adăugată încă o dată (butonul devine „Este în lista ta”)

## 6. Sursa datelor

**API:** Open Library, https://openlibrary.org/developers/api (nu necesită cheie).

| La ce folosește | Cerere |
|---|---|
| Căutare | `GET https://openlibrary.org/search.json?{type}={text}&page={page}&limit=20&fields=key,title,author_name,first_publish_year,cover_i,edition_count` |
| Carte (work) | `GET https://openlibrary.org/works/{id}.json` |
| Ediții | `GET https://openlibrary.org/works/{id}/editions.json?limit=10` |
| Numele autorului | `GET https://openlibrary.org/authors/{authorId}.json` |
| Copertă | `https://covers.openlibrary.org/b/id/{coverId}-M.jpg` |

**Ce am reținut despre date:**
- la căutare cer doar câmpurile de care am nevoie, cu `fields`
- răspunsul pentru o carte (work) conține autorii doar ca id-uri, așa că numele autorilor pentru pagina cărții le iau cu cererea pentru autori
- `description` poate fi text sau un obiect cu câmpul `value`; în ambele cazuri îl transform în text simplu
- multe câmpuri pot lipsi (copertă, an, descriere, număr de pagini), așa că fiecare câmp are o valoare de rezervă
- fac cereri doar când se trimite formularul sau se schimbă pagina, nu la fiecare tastă apăsată

**Stări:**
- încărcare: indicator de progres cât timp rulează cererea
- gol: „Nu am găsit cărți pentru …” când căutarea nu întoarce nimic; un mesaj pe pagina Lista mea când lista e goală
- eroare: un `Alert` cu mesajul erorii și un buton „Încearcă din nou”
- nu există: un id de carte necunoscut afișează mesajul „Această carte nu există” și un link înapoi

**Cheie în localStorage:** `book-reading-list`

## 7. Planul interfeței

**Componente Material UI:** `AppBar`, `Toolbar`, `Container`, `Grid`, `Stack`, `Card`, `CardMedia`, `CardContent`, `CardActions`, `TextField`, `Select`, `MenuItem`, `Button`, `IconButton`, `Rating`, `Pagination`, `List`, `ListItem`, `Alert`, `Snackbar`, `CircularProgress`, `Chip`, `Typography`

**Așezarea în pagină:**
- antet: numele aplicației și linkuri către Căutare și Lista mea
- pagina de căutare: tipul căutării și câmpul de text pe un rând (unul sub altul pe telefon), apoi rezultatele și paginarea
- rezultate: o coloană pe telefon, 2 de la `sm`, 3 de la `md`, 4 de la `lg`
- pagina cărții: coperta și informațiile una lângă alta de la `md`, una sub alta pe telefon; subiectele ca chip-uri; edițiile ca listă
- pagina Lista mea: câte un card pentru fiecare carte, cu alegerea statusului, nota, câmpul pentru notiță și butonul de ștergere

**Tema:** `createTheme` în `theme.js`, cu culorile principală și secundară, fontul și raza colțurilor. Deciziile de design care se repetă stau în temă; ajustările punctuale se fac cu `sx`.

## 8. Planul de accesibilitate

- tastatură: toate acțiunile (căutare, paginare, status, notă, notiță, adăugare / scoatere) merg cu Tab, Enter, Space și săgeți
- etichete: fiecare câmp are o etichetă vizibilă (tipul căutării, textul căutat, statusul, notița); nota are un nume accesibil; butoanele care au doar iconiță au `aria-label` (de exemplu „Scoate din listă”)
- titluri: un singur `h1` pe pagină, apoi `h2` pentru secțiuni, în ordine
- text alternativ: copertele folosesc „Coperta cărții {titlu}”; coperta de rezervă spune că nu există copertă
- contrast: verific că culorile temei au contrast suficient cu textul alb
- feedback la validare: erorile apar sub câmp, cu `helperText` și `error`, nu doar prin culoare
- navigare: zona de navigare folosește `component="nav"` cu `aria-label`

## 9. Planul de testare

**Parcursuri principale:**
- căutare după autor → rezultate → deschid o carte → o adaug în listă → o văd pe pagina Lista mea
- schimb statusul, nota și notița, reîncarc pagina: modificările sunt tot acolo
- scot o carte din listă
- deschid o carte și apăs Back: apare aceeași pagină de rezultate

**Cazuri-limită:**
- căutare goală sau cu un singur caracter → mesaj de validare, nicio cerere
- căutare fără rezultate (de exemplu „qwxzqwxz”)
- carte fără copertă, an, autor sau descriere
- descriere primită ca obiect în loc de text
- id necunoscut (`/books/OL0W`) și rută necunoscută (`/abc`)
- fără conexiune la internet → starea de eroare, apoi „Încearcă din nou” funcționează
- notiță mai lungă de 500 de caractere
- aceeași carte adăugată de două ori

**Logica de verificat:**
- normalizarea răspunsului (câmpurile lipsă devin `null` sau valori goale)
- reducer-ul: adăugarea, scoaterea și schimbarea statusului, a notei sau a notiței întorc obiecte noi și nu modifică starea veche

**Dispozitive:** browser pe desktop și lățime de telefon (modul de dispozitiv din DevTools).

## 10. Împărțirea pe zile

| Zi | Ce fac |
|---|---|
| Marți, 1 dec. | scriu planul; creez proiectul Vite; instalez MUI și React Router; șterg fișierele de start nefolosite |
| Miercuri, 2 dec. | tema; `Layout`; rutele cu pagini goale și `NotFoundPage`; `api/openLibrary.js` cu normalizarea; `useFetch` |
| Joi, 3 dec. | `SearchForm` cu tipul căutării și validare; rezultatele cu `BookCard`; paginarea; stările de încărcare, gol și eroare; coperta de rezervă în `BookCover` |
| Vineri, 4 dec. | `BookPage` cu `useParams` (carte, ediții, autori); `useLocalStorage`; `ReadingListContext` cu `useReducer`; adăugarea în listă |
| Sâmbătă, 5 dec. | `ReadingListPage` cu `ReadingListItem` (status, notă, notiță); verificări pe telefon; verificări de accesibilitate |
| Duminică, 6 dec. | parcurg planul de testare și repar bug-urile; README; secțiunile 11 și 12; verific o clonă curată și build-ul |

## 11. Schimbări pe parcurs

- **2 dec.** — Am ales un stil modern, cu grena ca și culoare principală și auriu ca accent, bara de sus grena și butoane rotunjite. Planul nu fixa culorile.
- **3 dec.** — Lista tipurilor de căutare (`SEARCH_TYPES`) stă în `api/openLibrary.js`, nu în componenta formularului, pentru că regula de lint `only-export-components` nu permite exportul de constante din fișierele de componente.
- **3 dec.** — Pagina de căutare are o bandă grena cu formularul în ea. Cărțile fără copertă primesc o copertă desenată, cu titlul și autorul, iar coperțile arată ca niște cărți (umbră pe cotor, ridicare la hover).
- **4 dec.** — Planul spunea că lista de lectură folosește `useReducer` și `useLocalStorage`. În cod, funcția reducer (`readingListReducer`) este aplicată prin setter-ul din `useLocalStorage`, ca fiecare schimbare să fie salvată automat și sincronizată între taburi. Cerința „Context sau useReducer” este acoperită de context.
- **4 dec.** — Contextul este împărțit în trei fișiere (`ReadingListContext.js`, `ReadingListProvider.jsx`, `hooks/useReadingList.js`), din cauza aceleiași reguli de lint. `BookCover` a primit prop-ul `width`, ca pe pagina cărții coperta să fie mai mare.
- **5 dec.** — Am implementat și filtrarea listei după status, care era opțională în plan. Numerele de la filtre sunt calculate din listă, nu salvate separat.

## 12. Dovada finalizării

### Capturi de ecran

| Pagina | Desktop | Telefon |
|---|---|---|
| Căutare | ![](screenshots/cautare-desktop.png) | ![](screenshots/cautare-telefon.png) |
| Pagina cărții | ![](screenshots/carte-desktop.png) | ![](screenshots/carte-telefon.png) |
| Lista mea | ![](screenshots/lista-desktop.png) | ![](screenshots/lista-telefon.png) |
| Pagina „nu există” | ![](screenshots/404-desktop.png) | – |

### Plan față de rezultat

| Din plan | Rezultat |
|---|---|
| Căutare după titlu, autor sau subiect, cu paginare |  realizat |
| Carduri cu copertă, titlu, autori, an |  realizat (plus numărul de ediții) |
| Pagina cărții cu descriere, subiecte și ediții |  realizat (cel mult 10 ediții) |
| Adăugare și scoatere din listă |  realizat |
| Trei statusuri |  realizat |
| Notă 1–5 stele și notiță personală |  realizat (notița are maximum 500 de caractere și contor) |
| Copertă și texte de rezervă |  realizat |
| Stări de încărcare, gol și eroare |  realizat |
| Pagină „nu există” |  realizat (rute necunoscute și id-uri inexistente) |
| Opțional: filtrare după status |  realizat |
| Opțional: sortare |  nerealizat |
