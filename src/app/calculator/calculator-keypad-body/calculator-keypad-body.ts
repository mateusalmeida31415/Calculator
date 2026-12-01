import { Component, input, model, output, signal } from '@angular/core';
import { ButtonDigit } from '../../components/button-digit/button-digit';
import { evaluate } from 'mathjs';

interface OptionsUtility{
  botton: "AC" | "C" | "±";
}

@Component({
  selector: 'app-calculator-keypad-body',
  imports: [ButtonDigit],
  templateUrl: './calculator-keypad-body.html',
  styleUrl: './calculator-keypad-body.css',
  host: {
    'id': 'keypad',
    'class': 'keypad',
    'role': 'group', 
    'aria-label': 'Teclado da calculadora'
  }
})
export class CalculatorKeypadBody {
  protected readonly optionsUtility = signal([
    {button: "AC", action: "clear-all", label: "Limpar tudo"},
    {button: "C", action: "clear", label: "Limpar última entrada"},
    {button: "±", action: "toggle-sign", label: "Alterar sinal"}
  ]);

  display = model.required<string>();

  onClick(button: string | number){

    if(this.display() === "ERROR!"){
      this.display.set("");
    }
    // Se o display estiver mostrando zero e eu clicar no zero
    // Nada vai aconter 
    if((button === "0" || button === 0) && this.display() === "0"){
      return;
    }

    // Se eu clicar em um botão diferente de zero 
    // Com o display mostrando somente o valor padrão zero
    // O Zero será removido
    if(this.display() === "0"){
      this.display.set("");
    }
    
    // Atualizar a expressão que irá aparecer no display a medida que vou 
    // apertando os botões. Cria uma string de caracteres que representa 
    // uma expressão matemática
    this.display.update((current) => `${current}${button}`);
  }

  onCleanAll(){
    // Modifica o valor do display para zero
    this.display.update((current) => "0");
  }

  onCleanOne(){
    // Impede de limpar o display se o valor mostrado é o zero
    if(this.display() === "0"){
      return;
    } 
    // Números entre 0 e 9 ou operadores unicos são transformado em 0
    if(this.display().length === 1){
      this.display.set("0");
      return;
    }
    // Quando a expressão tem mais de 1 caracteres 
    // Vai removendo um por um 
    // Quando chegar a 1 será trocado por zero, pela if anterior
    this.display.update((current) => current.slice(0, -1));
  }

  onCalculate(){
    try{
      const result = evaluate(this.display()) as number;
      this.display.set(`${result}`);
    }catch(error){
      this.display.set("ERROR!");
    }
  }

  // Vai mudar o sinal de + ou -
  onChangeSinal(){
    const arrayStringReverse = this.display().split("").reverse();

    for(let [index, s] of arrayStringReverse.entries()){
      if(s === "+"){
        arrayStringReverse[index] = "-" 
        break;
      }

      if(s === "-"){
        arrayStringReverse[index] = "+";
        break; 
      }
    }

    const mathExpression = arrayStringReverse.reverse().join("");
    this.display.set(mathExpression);
  }
}
