# Solar Production Simulator

## 1. Descrizione del Progetto

Il presente applicativo implementa un prototipo software finalizzato alla stima della produzione energetica di impianti fotovoltaici residenziali. Il sistema elabora i dati di irraggiamento solare in base alla localizzazione geografica e alle specifiche tecniche dei moduli, esponendo i risultati sia tramite un'interfaccia web (UI) sia attraverso un'interfaccia programmatica (REST API).

## 2. Architettura e Stack Tecnologico

L'applicativo è strutturato secondo un'architettura a servizi separati, containerizzati tramite Docker per garantire la massima portabilità e isolamento dell'ambiente.

- **Backend (Python / FastAPI):** Gestisce la logica di calcolo e l'esposizione dei dati. L'utilizzo di FastAPI permette la validazione automatica degli input e la generazione della documentazione OpenAPI.
- **Data Management (Pandas):** All'avvio del servizio (bootstrap), il sistema esegue l'ingestione di un dataset storico relativo all'irraggiamento di 242 comuni italiani. I dati vengono mappati in memoria per garantire ricerche con complessità computazionale O(1).
- **Frontend (Angular):** Interfaccia utente reattiva per l'immissione dei parametri di simulazione e la visualizzazione dei report.
- **Reporting:** Generazione di documentazione tecnica in formato PDF tramite l'integrazione di librerie per la renderizzazione lato client.

## 3. Requisiti e Deployment

Il sistema è configurato per l'esecuzione in ambienti containerizzati. L'unico requisito software è la presenza del motore **Docker**.

### Procedura di avvio

Per inizializzare l'intero stack (Backend e Frontend), eseguire il seguente comando dalla root del progetto:

```bash
docker compose up --build -d
```

## 4. Modalità di Accesso e Test

### Interfaccia Utente

Il servizio frontend è esposto sulla porta standard HTTP http://localhost una volta avviati i container.

### Documentazione API (Swagger)

Il backend integra nativamente la documentazione delle interfacce. È possibile consultare gli endpoint disponibili, gli schemi di richiesta (JSON) e i codici di risposta al seguente indirizzo: http://localhost:8000/docs

## 5. Algoritmo di Calcolo

La stima della produzione annuale (E) segue la metodologia standard di settore:

E = P * GHI * PR

dove:

- P: Potenza nomminale dell'impianto (kWp).
- GHI: Irraggiamento Globale Orizzontale annuale specifico per la località selezionata (estratto dal dataset integrato).
- PR (Performance Ratio): Coefficiente di efficienza del sistema, impostato cautelativamente a 0.85 per includere le perdite di sistema.
