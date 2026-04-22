import { Component, Input } from '@angular/core';
import { CvData, Education, Experience, SkillLevel } from '../../../../models/cv.models';

@Component({
  selector: 'app-cv-template-classic',
  standalone: true,
  templateUrl: './cv-template-classic.html',
  styleUrl: './cv-template-classic.scss',
})
export class CvTemplateClassicComponent {
  @Input({ required: true }) cv!: CvData;

  skillWidth(nivel: SkillLevel): string {
    const map: Record<SkillLevel, string> = { basico: '33%', intermedio: '66%', avanzado: '100%' };
    return map[nivel] ?? '50%';
  }

  expDateRange(exp: Experience): string {
    const fin = exp.actual ? 'Actual' : (exp.fechaFin ?? '');
    return fin ? `${exp.fechaInicio} — ${fin}` : exp.fechaInicio;
  }

  eduDateRange(edu: Education): string {
    const fin = edu.actual ? 'En curso' : (edu.fechaFin ?? '');
    return fin ? `${edu.fechaInicio} — ${fin}` : String(edu.fechaInicio);
  }
}
