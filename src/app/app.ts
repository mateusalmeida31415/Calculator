import { Component } from '@angular/core';
import { CalculatorPage } from './calculator/calculator-page';

@Component({
  selector: 'app-root',
  imports: [CalculatorPage],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}
