import { Component, input } from '@angular/core';

@Component({
  selector: 'app-calculator-display',
  imports: [],
  templateUrl: './calculator-display.html',
  styleUrl: './calculator-display.css',
  host: {
    'id': 'calculator-display',
    'class': 'calculator-display',
  }
})
export class CalculatorDisplay {
  display = input<string>("0");
}
