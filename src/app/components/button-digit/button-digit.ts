import { Component, input } from '@angular/core';

@Component({
  selector: 'button[appDigit]',
  imports: [],
  templateUrl: './button-digit.html',
  styleUrl: './button-digit.css',
  host: {
    'class' : 'key',
    '[class.key--zero]': 'isKeyZero()',
    '[class.key--equals]': 'isKeyEquals()',
    '[class.key--operator]': 'isKeyOperator()',
    '[class.key--utility]': 'isKeyUtility()',
    'type': 'button',
  }
})
export class ButtonDigit {
  isKeyZero = input<boolean>(false);
  isKeyEquals = input<boolean>(false);
  isKeyOperator = input<boolean>(false);
  isKeyUtility = input<boolean>(false);
  // ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label'});
}
