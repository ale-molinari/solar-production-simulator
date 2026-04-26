import pandas as pd 
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
route_file = os.path.join(BASE_DIR, 'data.xlsx')

def retrieve_data(data)-> dict:
    
    columns = ['Reg', 'Prov', 'Comune', 'Lat', 'Long', 'Alt', 'Periodo', 
               'Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago', 'Set',
                'Ott', 'Nov', 'Dic', 'Annua']
    
    data= pd.read_excel(route_file, sheet_name='DATI' , skiprows=3, names=columns)

    data['Comune'] = data['Comune'].astype(str).str.strip()

    original_dict = dict(zip(data['Comune'], data['Annua']))

    optimized_dict = {}
    for comune, annua in original_dict.items():
        comune_lower = comune.lower()
        optimized_dict[comune_lower] = annua
        
        if '(' in comune_lower and ')' in comune_lower:
            parts = comune_lower.split('(')
            first_alias = parts[0].strip()

            if first_alias:
                optimized_dict[first_alias] = annua
                
            alias_dentro = parts[1].split(')')[0].strip()
            if alias_dentro:
                optimized_dict[alias_dentro] = annua

    return optimized_dict

IRRAGGIAMENTO_DB = retrieve_data(route_file)    