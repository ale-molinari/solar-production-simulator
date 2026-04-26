import { Component, ChangeDetectorRef } from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'
import { HttpClient } from '@angular/common/http'
import jsPDF from 'jspdf'

@Component({
  selector : 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App{
  potenza: number | null = null;
  comune: string = '';
  risultato: any = null;
  errore: string = '';
  
  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

calcolaProduzione() {
  console.log("Bottone cliccato! Potenza:", this.potenza, "Comune:", this.comune);
  this.errore = '';
  this.risultato = null;
  if(!this.potenza || !this.comune) {
    this.errore = 'Per favore, inserisci sia la potenza che il comune.';
    console.log("Errore validazione:", this.errore);
    return;
  }

const url = `http://localhost:8000/api/sunpark?potenza=${this.potenza}&comune=${this.comune}`;
console.log("Faccio la chiamata a URL:", url);

this.http.get(url).subscribe({
  next: (dati) =>{
    console.log("Risposta ricevuta dal backend:", dati);
    this.risultato = dati;
    this.cdr.detectChanges();
  },
  error: (err) => {
    console.error("Errore dal backend:", err);
    this.errore = err.error?.detail || 'Errore durante la comunicazione con il server.';
    this.cdr.detectChanges();
  }
})
}

scaricaPDF() {
  if (!this.risultato) return;
  
  const pdf = new jsPDF('p', 'mm', 'a4');
  pdf.setFontSize(22);
  pdf.text("Report di Produzione SunPark", 20, 20);
  pdf.setFontSize(14);
  pdf.text(`Comune: ${this.risultato.input.comune}`, 20, 40);
  pdf.text(`Potenza: ${this.risultato.input.potenza} kWp`, 20, 50);
  pdf.setFontSize(16);
  pdf.setFont("helvetica", "bold");
  pdf.text(`Produzione stimata: ${this.risultato.risultato.produzione_annuale_kwp} kWh/anno`, 20, 70);
  pdf.setFontSize(10);
  pdf.setFont("helvetica", "normal");
  pdf.text(this.risultato.risultato.messaggio, 20, 80);
  pdf.save(`Report_SunPark_${this.risultato.input.comune}.pdf`);
}
}
