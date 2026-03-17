import { Component, input } from '@angular/core';

export type ButtonVariant = 'nav' | 'filter' | 'primary';

@Component({
  selector: 'app-action-button',
  standalone: true,
  imports: [],
  templateUrl: './action-button.component.html',
  styleUrl: './action-button.component.css',
  host: {
    '[class.sidebar-nav-button]': 'variant() === "nav"',
  },
})
export class ActionButtonComponent {
  readonly label = input.required<string>();
  readonly variant = input<ButtonVariant>('nav');
  readonly type = input<'button' | 'submit'>('button');
  readonly disabled = input<boolean>(false);
  readonly active = input<boolean>(false);
  readonly icon = input<string | null>(null);

  get variantClass(): string {
    return `action-btn--${this.variant()}`;
  }
}
