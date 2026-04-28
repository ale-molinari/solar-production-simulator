import { Component, computed, DestroyRef, effect, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { form, FormField, min, required } from '@angular/forms/signals';
import { jsPDF } from 'jspdf';
import { catchError, finalize } from 'rxjs';
import { MasterService } from './service/master';

interface IFormData {
  potenza: number;
  comune: string;
}

@Component({
  selector : 'app-root',
  imports: [FormField],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private readonly service = inject(MasterService);
  private readonly destryRef = inject(DestroyRef);

  protected readonly loading = signal<boolean>(false);
  protected readonly risultato = signal<any>(undefined);
  protected readonly errore = signal<string | undefined>(undefined);

  private readonly data = signal<IFormData>({ potenza: 0, comune: '' });
  protected readonly formData = form<IFormData>(this.data, schema => {
    required(schema.potenza, { message: 'La potenza deve essere maggiore di 0.' });
    required(schema.comune, { message: 'Inserisci un comune valido.' });
    min(schema.potenza, 1, { message: 'La potenza deve essere maggiore di 0 kWp.' });
  });

  protected readonly erroriValidazione = computed(() =>
    this.formData().errorSummary().map(e => e.message).filter(m => !!m)
  );

  constructor() {
    effect(() => {
      this.formData().value();
      this.errore.set(undefined);
    });
  }

  protected calcolaProduzione() {
    this.risultato.set(undefined);
    const { value, invalid } = this.formData();
    
    if(invalid()) {
      this.errore.set('Per favore, inserisci sia la potenza che il comune.');
      return;
    } else {
      this.errore.set(undefined);
    }

    this.loading.set(true);
    this.service.get('sunpark', value()).pipe(
      takeUntilDestroyed(this.destryRef),
      catchError(err => {
        this.errore.set(err.error?.detail || 'Errore durante la comunicazione con il server.');
        throw err;
      }),
      finalize(() => this.loading.set(false))
    ).subscribe(res => {
      this.risultato.set(res);
      this.errore.set(undefined);
    });
  }

  protected scaricaPDF() {
    if (!this.risultato()) return;
    const { input, risultato } = this.risultato();
    
    const pdf = new jsPDF('p', 'mm', 'a4');
    pdf.setFontSize(22);
    pdf.text("Report di Produzione Impianto Fotovoltaico", 20, 20);
    pdf.setFontSize(14);
    pdf.text(`Comune: ${input.comune}`, 20, 40);
    pdf.text(`Potenza: ${input.potenza} kWp`, 20, 50);
    pdf.setFontSize(16);
    pdf.setFont("helvetica", "bold");
    pdf.text(`Produzione stimata: ${risultato.produzione_annuale_kwh} kWh/anno`, 20, 70);
    pdf.setFontSize(10);
    pdf.setFont("helvetica", "normal");
    pdf.text(risultato.messaggio, 20, 80);
    pdf.save(`Report_Efficienza_${input.comune}.pdf`);
  }
}
