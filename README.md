# Bergamo Fortezza Digitale Aperta
Avvio: nella cartella, `python3 -m http.server`, poi http://localhost:8000. Va bene anche GitHub Pages.

    index.html                 homepage
    home.js, config.js   script della homepage
    itinerario.html   itinerario e schede
    data.js                    contenuti delle schede
    ponte.html                 demo ponte levatoio
    img/ audio/ panorami/      materiali (da creare)

- Nuovo testo di una tappa: in data.js, dopo TAPPE, scrivere `Object.assign(TAPPE[0],{nome:'…',stato:'verificato',sezioni:['…','…']})`. Stati: verificato, dimostrativo, in preparazione.
- Panorami 2:1: copiarli in panorami/ e aggiungerli a PANOS in home.js.
- GLB: la parte mobile ha l'origine sulla cerniera; la cinematica è la funzione kinematics in ponte.html.
- Foto, documenti e audio: le pagine non li mostrano ancora.
