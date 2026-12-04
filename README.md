# Netflix Clone (React)

Applicazione web ispirata all'interfaccia di Netflix sviluppata in **React** utilizzando **Class Components**, **React Bootstrap** e integrazione con API REST esterne per la ricerca di film/serie TV e la gestione delle recensioni utente.

---

## Funzionalità principali

* **Catalogo dinamico in Home:** Visualizzazione di gallerie tematiche (*Harry Potter*, *Avengers*, *Star Wars*) caricate tramite chiamate asincrone all'API OMDb.
* **Ricerca in tempo reale:** Barra di ricerca nella navbar per cercare qualsiasi titolo nel database OMDb e visualizzarne i risultati.
* **Gestione completa delle recensioni (CRUD):**
  * Lettura delle recensioni esistenti associate a ogni singolo titolo (`GET`).
  * Invio di nuove recensioni con testo e valutazione da 1 a 5 (`POST`).
  * Eliminazione delle recensioni (`DELETE`).
* **Gestione stati UI:** Indicatori di caricamento (`Spinner`), messaggi di errore dedicati (`Alert`) e annullamento automatico delle richieste HTTP in sospeso tramite `AbortController`.

---

## Funzionalità Extra Implementate

Di seguito le funzionalità aggiuntive integrate per rendere l'applicazione più completa e interattiva:

1. **Modale a 3 schede (`Recensioni`, `Dettagli`, `Trailer`):**
   * Al click su una locandina si apre una modale con navigazione a schede stile Netflix (`netflix-tabs`).
   * **Recensioni:** Permette di consultare, aggiungere ed eliminare commenti e voti per il titolo selezionato.
   * **Dettagli:** Effettua una chiamata dedicata ad OMDb (`?i=imdbID&plot=full`) mostrando valutazione IMDb, durata, classificazione, trama completa, genere, regia e cast.
   * **Trailer:** Integra la **YouTube Data API v3** per cercare automaticamente il trailer ufficiale del titolo e riprodurlo direttamente dentro la modale tramite player `<iframe>` responsive 16:9.

2. **Navigazione e filtri della Navbar funzionanti:**
   * **Home / Logo Netflix:** Ripristina la vista principale con le gallerie predefinite.
   * **Tv Shows & Movies:** Filtra le chiamate all'API OMDb per tipologia (`type=series` e `type=movie`), aggiornando dinamicamente anche il titolo della pagina.
   * **Recently Added:** Mostra una selezione dedicata alle uscite recenti (`y=2025`).

3. **Sistema "My List" (Preferiti persistente):**
   * Nella scheda **Dettagli** della modale è presente un'icona a forma di cuore che permette di aggiungere o rimuovere il film dalla propria lista personale.
   * La lista viene salvata nel `localStorage` del browser per rimanere disponibile anche dopo il ricaricamento della pagina.
   * La voce **My List** nella navbar mostra un badge con il numero di titoli salvati e apre la galleria dedicata ai preferiti.

4. **Filtro per Genere (`GenresToolbar`):**
   * Il menu a tendina **Genres** permette di filtrare rapidamente il catalogo selezionando *Tutti*, *Comedy*, *Drama* o *Thriller*.

---

## Tecnologie utilizzate

* **React** (Class Components, `state`, lifecycle methods `componentDidMount` / `componentWillUnmount`)
* **React Bootstrap** & **Bootstrap 5**
* **React Icons** (`react-icons/fa`, `react-icons/bs`)
* **Vite** (gestione ambiente e variabili `.env`)
* **OMDb API** (catalogo film e serie TV)
* **YouTube Data API v3** (ricerca ed embed trailer)
* **Strive School Comments API** (gestione recensioni)

---

## Struttura del progetto

```text
src/
├── components/
│   ├── fixedComponents/
│   │   ├── Footer.jsx
│   │   └── Navigation.jsx
│   ├── AddComment.jsx
│   ├── CommentArea.jsx
│   ├── CommentList.jsx
│   ├── ErrorAlert.jsx
│   ├── GenresToolbar.jsx
│   ├── Loading.jsx
│   ├── MovieDetails.jsx
│   ├── MovieGallery.jsx
│   ├── MovieTrailer.jsx
│   ├── Poster.jsx
│   ├── SingleComment.jsx
│   └── SingleMovie.jsx
├── App.css
├── App.jsx
├── config.js
├── gallerie.js
└── main.jsx