import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AbstractControl, FormArray, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-languages-step',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './languages-step.html',
  styleUrl: './languages-step.scss',
})
export class LanguagesStepComponent {
  @Input({ required: true }) itemsArray!: FormArray;
  @Output() addItem = new EventEmitter<void>();
  @Output() removeItem = new EventEmitter<number>();

  readonly niveles = [
    { value: 'Nativo', label: 'Nativo' },
    { value: 'C2', label: 'C2 — Maestría' },
    { value: 'C1', label: 'C1 — Avanzado' },
    { value: 'B2', label: 'B2 — Intermedio alto' },
    { value: 'B1', label: 'B1 — Intermedio' },
    { value: 'A2', label: 'A2 — Básico' },
    { value: 'A1', label: 'A1 — Principiante' },
  ];

  asGroup(control: AbstractControl): FormGroup {
    return control as FormGroup;
  }
}
