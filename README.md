# Prova Tecnica SunPark - Simulatore Fotovoltaico

Questo è il mio progetto per la prova tecnica di SunPark. L'obiettivo era realizzare un prototipo per calcolare la produzione energetica di un impianto residenziale.

## Come è stato sviluppato
Ho diviso il progetto in due parti principali:
- **Backend (Python / FastAPI)**: Si occupa di leggere il file Excel all'avvio (caricandolo in un dizionario per rendere le ricerche veloci) e di fare il calcolo matematico. Ho scelto FastAPI perché è moderno, tipizzato e genera automaticamente la documentazione dell'API.
- **Frontend (Angular)**: Un'interfaccia utente essenziale e pulita che comunica con il backend, mostra il risultato e permette di scaricarlo in formato PDF usando le librerie `html2canvas` e `jspdf`.

## Come avviare il progetto (Docker)
Ho configurato il progetto in modo che sia avviabile senza dover installare dipendenze o librerie sul computer.

Assicurati di avere Docker installato e in esecuzione. Apri il terminale all'interno di questa cartella principale e digita:

```bash
docker compose up --build
```
*(Nota: il primo avvio potrebbe richiedere un minutino perché deve scaricare le immagini di Node e Python)*.

## Come testare l'applicativo

Una volta che il terminale ha finito le operazioni e i due server sono accesi, puoi usare l'applicativo in due modi:

1. **Interfaccia Utente (Per l'utente finale)**
   Apri il browser all'indirizzo: `http://localhost:4200`
   Qui puoi testare il simulatore inserendo i dati e provando a scaricare il report in PDF.

2. **Interfaccia API (Per sistemi terzi)**
   Apri il browser all'indirizzo: `http://localhost:8000/docs`
   Troverai l'interfaccia Swagger UI generata in automatico. Da qui puoi vedere l'endpoint `/api/sunpark`, capirne la struttura (parametri richiesti e risposte in JSON) e fare chiamate di test cliccando su "Try it out".
