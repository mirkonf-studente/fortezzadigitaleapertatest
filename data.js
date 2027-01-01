// Unico file da modificare per le schede. Campi: nome, stato, coord [lng,lat], sezioni (testi in ordine).
window.SEZIONI=['Nome del luogo','Dove ci troviamo: ieri e oggi','Perché è importante','Le cifre','Voci dalla storia','Fonti e approfondimenti'];
window.TAPPE=Array.from({length:16},(_,i)=>({id:i+1,nome:`Tappa ${i+1}`,stato:'in preparazione',coord:null,sezioni:[]}));
window.TRASVERSALI=['I Baluardi','Le Cortine'].map(nome=>({nome,stato:'in preparazione',sezioni:[]}));
