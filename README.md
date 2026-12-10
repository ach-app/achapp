# ACHAPP — achapp.it

Sito web statico ufficiale di **[achapp.it](https://achapp.it/)**, pubblicato tramite **GitHub Pages** (branch `gh_pages`) come vetrina delle applicazioni mobile pubblicate su Google Play e sugli store digitali.

---

## Struttura del progetto

```text
.
├── index.html          # Pagina principale della vetrina (IT / EN)
├── 404.html            # Pagina 404 personalizzata per GitHub Pages
├── data/
│   └── catalog.js      # Unico file da modificare per gestire app e account sviluppatori
├── css/
│   └── styles.css      # Stili, layout responsivo e temi scuro/chiaro
├── js/
│   └── app.js          # Logica filtri, ricerca, multilingua, modale app e lightbox
├── assets/
│   └── favicon.svg     # Logo e icona vettoriale ACHAPP
├── CNAME               # Dominio custom GitHub Pages (achapp.it)
├── .nojekyll           # Disattiva la build Jekyll per servire direttamente i file statici
├── robots.txt          # Direttive per i motori di ricerca
└── sitemap.xml         # Mappa del sito bilingue IT/EN
```

---

## Come gestire il catalogo (`data/catalog.js`)

Tutta la vetrina è pilotata da **`data/catalog.js`** senza bisogno di compilatori o build tool.

### 1. Rendere visibili le app già preconfigurate
Nel file `data/catalog.js` sono già presenti tutte e 4 le app dell'account **Giancarlo Achler**:
- `Io Sono Qui` (`it.ach.iosonoqui`) → `published: true` (visibile)
- `Dove Sono i Miei` (`it.ach.dovesonoimiei`) → `published: true` (visibile)
- `Dove Sono i Miei plus` (`it.ach.dovesonoimieiplus`) → `published: false` (nascosta)
- `Giochi Vintage` (`it.ach.giochivintage`) → `published: false` (nascosta)

Non appena una delle app in test diventa pubblica sul Google Play Store, apri `data/catalog.js` e cambia:
```js
published: false,
```
in:
```js
published: true,
```
Il conteggio delle app, i filtri di categoria, la ricerca e i dati strutturati SEO si aggiorneranno automaticamente.

### 2. Aggiungere un nuovo account sviluppatore
In `data/catalog.js`, all'interno dell'array `developers`, è già presente un blocco di esempio commentato. Aggiungi il nuovo oggetto profilo con un `id` univoco (es. `"noah-achler"`):
- Quando sono attivi **2 o più account**, nella barra strumenti del catalogo compare **automaticamente** il filtro per account sviluppatore (*Tutti / Giancarlo Achler / Nuovo Account*), e la sezione *Account Sviluppatori* mostra tutte le schede affiancate.
- Supporta link sia a **Google Play** (`stores.googlePlay`) sia ad **Apple App Store** (`stores.appStore`).

### 3. Aggiungere una nuova applicazione
Copia un elemento esistente nell'array `apps` di `data/catalog.js`, imposta `developerId` con l'`id` dell'account sviluppatore corrispondente e compila le sezioni `i18n.it` e `i18n.en`.

### 4. Link diretti alle singole app
Ogni app pubblicata ha anche un link diretto condivisibile che apre subito la sua scheda dettagliata:
- `https://achapp.it/#app=io-sono-qui`
- `https://achapp.it/#app=dove-sono-i-miei`
- Versione inglese diretta: `https://achapp.it/?lang=en`

---

## Nota per AdMob (`app-ads.txt`)
Se in futuro vorrai collegare `https://achapp.it` come **Sito web dello sviluppatore** nelle schede Google Play per la verifica AdMob, ti basterà aggiungere il file `app-ads.txt` nella radice di questo repository accanto a `index.html`.
