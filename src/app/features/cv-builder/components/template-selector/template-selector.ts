import { Component, inject } from '@angular/core';
import { TemplateType } from '../../../../models/cv.models';
import { CvDataService } from '../../services/cv-data.service';

interface TemplateOption {
  id: TemplateType;
  label: string;
  desc: string;
}

@Component({
  selector: 'app-template-selector',
  standalone: true,
  templateUrl: './template-selector.html',
  styleUrl: './template-selector.scss',
})
export class TemplateSelectorComponent {
  private readonly svc = inject(CvDataService);
  readonly activeTemplate = this.svc.activeTemplate;

  readonly templates: TemplateOption[] = [
    { id: 'classic', label: 'Clásico', desc: 'Formal · ATS-friendly' },
    { id: 'modern', label: 'Moderno', desc: 'Con barra lateral' },
  ];

  select(id: TemplateType): void {
    this.svc.setTemplate(id);
  }
}
