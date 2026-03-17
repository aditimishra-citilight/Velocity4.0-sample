import { Component, input, output, signal, HostListener, ElementRef, inject } from '@angular/core';
export interface DropdownOption {
  value: string;
  label: string;
}

const PANEL_MAX_HEIGHT = 220;

@Component({
  selector: 'app-dropdown-select',
  standalone: true,
  imports: [],
  templateUrl: './dropdown-select.component.html',
  styleUrl: './dropdown-select.component.css',
})
export class DropdownSelectComponent {
  readonly placeholder = input.required<string>();
  readonly options = input<DropdownOption[]>([]);
  readonly selectedValue = input<string | null>(null);
  readonly disabled = input<boolean>(false);
  readonly showArrow = input<boolean>(true);

  readonly valueChange = output<string | null>();

  protected readonly isOpen = signal(false);
  /** When true, panel opens above the trigger (for when space below is limited). */
  protected readonly openUp = signal(false);
  /** Ignore the next document click so the same click that opened the dropdown doesn't close it. */
  private ignoreNextDocClick = false;

  get displayLabel(): string {
    const val = this.selectedValue();
    if (val == null || val === '') return this.placeholder();
    const opt = this.options().find((o) => o.value === val);
    return opt?.label ?? this.placeholder();
  }

  toggle(): void {
    if (this.disabled()) return;
    const willOpen = !this.isOpen();
    if (willOpen) {
      this.ignoreNextDocClick = true;
      setTimeout(() => { this.ignoreNextDocClick = false; }, 0);
      this.updateOpenDirection();
    }
    this.isOpen.set(willOpen);
  }

  private updateOpenDirection(): void {
    const el = this.elRef.nativeElement as HTMLElement;
    const trigger = el.querySelector('.dropdown__trigger') as HTMLElement;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;
    this.openUp.set(spaceBelow < PANEL_MAX_HEIGHT && spaceAbove > spaceBelow);
  }

  select(option: DropdownOption): void {
    this.valueChange.emit(option.value);
    this.isOpen.set(false);
  }

  close(): void {
    this.isOpen.set(false);
  }

  private readonly elRef = inject(ElementRef);

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.isOpen()) return;
    if (this.ignoreNextDocClick) return;
    const el = this.elRef.nativeElement as HTMLElement;
    if (el.contains(event.target as Node)) return;
    this.close();
  }
}
