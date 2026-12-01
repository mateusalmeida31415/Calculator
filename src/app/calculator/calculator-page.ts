import { Component, signal } from '@angular/core';
import { CalculatorDisplay } from './calculator-display/calculator-display';
import { CalculatorKeypadBody } from './calculator-keypad-body/calculator-keypad-body';

@Component({
  selector: 'app-calculator-page',
  imports: [CalculatorDisplay, CalculatorKeypadBody],
  templateUrl: './calculator-page.html',
  styleUrl: './calculator-page.css',
  host: {
    'class': 'calculator',
  }
})
export class CalculatorPage {
  display = signal<string>("0");

  onShowOnDisplay(display: string){
    this.display.set(display);
  }
}
