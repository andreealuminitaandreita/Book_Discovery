# Book Discovery

Aplicație web în care poți căuta cărți în **Open Library**, poți vedea detaliile și edițiile unei cărți și îți poți ține o listă de lectură personală.

Proiect pentru disciplina Web avansat (anul III), tema 10 din lista de proiecte.

## Funcționalități

- Căutare după titlu, autor sau subiect, cu rezultate paginate
- Carduri cu copertă, titlu, autori, anul primei publicări și numărul de ediții
- Pagina unei cărți: copertă, autori, descriere, subiecte și lista edițiilor
- Listă de lectură cu trei statusuri: Vreau să citesc, Citesc, Terminată
- Notă de la 1 la 5 stele și notiță personală (maximum 500 de caractere) pentru fiecare carte
- Filtrarea listei după status
- Lista de lectură este păstrată în `localStorage`
- Copertă desenată automat (titlu și autor) pentru cărțile fără copertă
- Stări de încărcare, rezultat gol și eroare (cu buton „Încearcă din nou”) la fiecare cerere
- Pagină „nu există” pentru adrese necunoscute și pentru cărți inexistente
- Interfață responsive (desktop și telefon), cu un stil modern

## Tehnologii

React 19, Vite, React Router, Material UI.

## Instalare și pornire

Este nevoie de Node.js 20.19+ sau 22.12+.

```bash
git clone https://github.com/andreealuminitaandreita/Book_Discovery.git
cd Book_Discovery
npm install
npm run dev
```

Aplicația pornește la `http://localhost:5173`.

## Scripturi

| Comandă | Ce face |
|---|---|
| `npm run dev` | pornește serverul de dezvoltare |
| `npm run build` | creează versiunea finală în folderul `dist` |
| `npm run preview` | pornește local versiunea din `dist` |
| `npm run lint` | verifică codul cu Oxlint |

## Sursa datelor

[Open Library APIs](https://openlibrary.org/developers/api) — API public, fără cheie. Se folosesc căutarea (`/search.json`), detaliile unei cărți (`/works/{id}.json`), edițiile (`/works/{id}/editions.json`), autorii (`/authors/{id}.json`) și coperțile (`covers.openlibrary.org`).

## Structura proiectului

```
src/
├── api/          cereri către Open Library și transformarea răspunsurilor
├── components/   componente reutilizabile (Layout, SearchForm, BookCard, BookCover, AddToReadingList, ReadingListItem)
├── context/      contextul și provider-ul pentru lista de lectură
├── hooks/        useFetch, useLocalStorage, useReadingList
├── pages/        SearchPage, BookPage, ReadingListPage, NotFoundPage
├── theme.js      tema Material UI
├── App.jsx       rutele
└── main.jsx      punctul de pornire
```

Planul proiectului se află în [`docs/plan.md`](docs/plan.md).

## Limitări cunoscute

- Datele din Open Library nu sunt întotdeauna complete sau curate: unele cărți nu au copertă, an sau descriere, iar unii autori apar de două ori, scriși diferit. Aplicația afișează valori de rezervă pentru câmpurile lipsă.
- Pe pagina unei cărți se afișează cel mult 10 ediții.
- Numele autorilor de pe pagina cărții se cer separat pentru fiecare autor, așa că pagina face câteva cereri în plus.
- Lista de lectură este salvată doar în browserul curent (`localStorage`); nu se sincronizează între dispozitive.

## Versiunea predată

Versiunea de pe branch-ul `main` conține toate funcționalitățile obligatorii din plan, plus filtrarea listei după status (care era opțională). Sortarea listei nu a fost implementată. Diferențele față de plan sunt descrise în secțiunea 11 din [`docs/plan.md`](docs/plan.md).