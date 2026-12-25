{ document.getElementById('series').innerHTML = Object.entries(SERIES).map(([id, s]) => cardSerie(id, s)).join(''); }
