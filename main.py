from calculator import calculate_production
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from calculator import calculate_production
from data_loader import IRRAGGIAMENTO_DB
import uvicorn

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:4200",
                    "http://localhost"],
    allow_credentials = True,
    allow_methods = ['*'],
    allow_headers = ['*']
)
@app.get('/api/sunpark')
def show_data(potenza: float, comune: str):

    try:
        production = calculate_production(potenza, comune)
        return{
            "input" : {
                "potenza" : potenza, 
                "comune" : comune.strip().capitalize()
            },
            "risultato" : {
                "produzione_annuale_kwh" : production,
                "messaggio" : f"stima basata su irraggiamento medio {comune.strip().capitalize()}"
            }
        }
    except ValueError as e:
        raise HTTPException(status_code = 404, detail = str(e))

if __name__ == '__main__':
    uvicorn.run('__main__:app')
    
    

