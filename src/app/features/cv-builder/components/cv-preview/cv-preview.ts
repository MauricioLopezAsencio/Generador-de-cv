import { Component, inject } from '@angular/core';
import { CvTemplateClassicComponent } from '../cv-template-classic/cv-template-classic';
import { CvTemplateModernComponent } from '../cv-template-modern/cv-template-modern';
import { CvDataService } from '../../services/cv-data.service';

@Component({
  selector: 'app-cv-preview',
  standalone: true,
  imports: [CvTemplateClassicComponent, CvTemplateModernComponent],
  templateUrl: './cv-preview.html',
  styleUrl: './cv-preview.scss',
})
export class CvPreviewComponent {
  private readonly svc = inject(CvDataService);
  readonly cvData = this.svc.cvData;
  readonly activeTemplate = this.svc.activeTemplate;
}
