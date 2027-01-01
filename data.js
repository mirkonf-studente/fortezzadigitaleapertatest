// Unico file da modificare per le schede delle 16 tappe.
window.SEZIONI = [
  "Nome del luogo",
  "Dove ci troviamo: ieri e oggi",
  "Perché è importante",
  "Le cifre",
  "Voci dalla storia",
  "Fonti e approfondimenti"
];

window.TAPPE = Array.from({ length: 16 }, (_, i) => ({
  id: i + 1,
  nome: `Tappa ${i + 1}`,
  stato: "in preparazione",
  tempo: "10–15 min",
  accessibilita: "Viale delle Mura pianeggiante / acciottolato storico nei passaggi interni",
  coord: null,
  sezioni: []
}));

window.TRASVERSALI = ["I Baluardi", "Le Cortine"].map(nome => ({
  nome,
  stato: "in preparazione",
  tempo: "Approfondimento",
  accessibilita: "Scheda tematica",
  coord: null,
  sezioni: []
}));
