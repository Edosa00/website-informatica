
        // inizzializziamo variabili
        const DIMENSIONE = 15;

        let matriceGioco = [];

        let turnoAttuale = 1;

        let partitaAttiva = true;
        // java e html collegati
        const elementoTabellone = document.getElementById('tabellone');
        const elementoTestoGiocatore = document.getElementById('giocatore-corrente');
        const elementoBottoneRiavvia = document.getElementById('bottone-riavvia');
        
        // reset
        inizializzaGioco();

        function inizializzaGioco() {
            elementoTabellone.innerHTML = '';
            turnoAttuale = 1;
            partitaAttiva = true;
            elementoTestoGiocatore.textContent = "Nero";
            //matrice che contiene tabellone 
            matriceGioco = [];
            for (let riga = 0; riga < DIMENSIONE; riga++) {
                matriceGioco[riga] = [];
                for (let colonna = 0; colonna < DIMENSIONE; colonna++) {
                    matriceGioco[riga][colonna] = 0;
                }
            }
            console.log(matriceGioco);
            stampaCampo();
        }

        // stampiamo il campo
        function stampaCampo() {
            let testoHtml = ""; 
            for (let riga = 0; riga < DIMENSIONE; riga++) {
                testoHtml += "<div class=\"riga\" id=\"riga-" + riga + "\">";           // stampo le righe e poi nelle rige le colonne
                for (let colonna = 0; colonna < DIMENSIONE; colonna++) {
                    testoHtml += "<div class=\"casella\" id=\"riga" + riga + "-colonna-" + colonna + "\" data-riga=\"" + riga + "\" data-colonna=\"" + colonna + "\"></div>";
                }
                testoHtml += "</div>";
            }
            document.getElementById("tabellone").innerHTML = testoHtml;
        }

        // gestione click e cambio pedina dopo click
        function gestisciMossa(evento) {

            const r = parseInt(evento.target.dataset.riga);
            const c = parseInt(evento.target.dataset.colonna);
 
            if (partitaAttiva == false || matriceGioco[r][c] != 0) return; 

            matriceGioco[r][c] = turnoAttuale; 
            
            const nuovaPedina = document.createElement('div');
            nuovaPedina.classList.add('pedina');
            if (turnoAttuale == 1) nuovaPedina.classList.add('nera');
            else nuovaPedina.classList.add('bianca');
            evento.target.appendChild(nuovaPedina); 

            // cambiamo il turno oppure gestiamo la vittoria
            if (controllaVittoria(r, c) == true) {
                elementoTestoGiocatore.textContent = (turnoAttuale == 1) ? "Vince il nero!" : "Vince il bianco";
                partitaAttiva = false; 
                return; 
            }

            // Scambio 
            if (turnoAttuale == 1) {
                turnoAttuale = 2;
                elementoTestoGiocatore.textContent = "Bianco";
            } else {
                turnoAttuale = 1;
                elementoTestoGiocatore.textContent = "Nero";
            }
        } 

        // controlliamo la vittoria
        function controllaVittoria(rigaCorrente, colonnaCorrente) {
            const direzioni = [
                [[0, 1], [0, -1]],   
                [[1, 0], [-1, 0]],   
                [[1, 1], [-1, -1]],
                [[1, -1], [-1, 1]]  
            ];

            for (let i = 0; i < direzioni.length; i++) {
                let asse = direzioni[i];
                let contatorePedine = 1;

                for (let j = 0; j < asse.length; j++) {
                    let spostamento = asse[j];
                    let r = rigaCorrente + spostamento[0];
                    let c = colonnaCorrente + spostamento[1];

                    while (r >= 0 && r < DIMENSIONE && c >= 0 && c < DIMENSIONE && matriceGioco[r][c] == turnoAttuale) {
                        contatorePedine++;
                        r += spostamento[0];
                        c += spostamento[1];
                    }
                }
                if (contatorePedine >= 5) return true; 
            }
            return false;
        }

        // avvio della mossa
        elementoTabellone.addEventListener('click', gestisciMossa);

       // riavviare il gioco
        elementoBottoneRiavvia.addEventListener('click', inizializzaGioco);

        // Riavvia gioco
        inizializzaGioco();
    