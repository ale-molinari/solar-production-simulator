from data_loader import IRRAGGIAMENTO_DB

def calculate_production(kwp: float, comune: str):
    
    search_terms = comune.strip().lower()
    
    annual_ghi = IRRAGGIAMENTO_DB.get(search_terms)
    if annual_ghi is None:
        raise ValueError(f"Errore: Nessun comune corrispondente a '{comune}' trovato nel Database")

    efficiency = 0.85

    prod = kwp * annual_ghi * efficiency

    return round(prod,2)
    
