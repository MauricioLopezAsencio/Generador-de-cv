import { Component, Input } from '@angular/core';
import { CvData, Education, Experience, SkillLevel } from '../../../../models/cv.models';

@Component({
  selector: 'app-cv-template-modern',
  standalone: true,
  templateUrl: './cv-template-modern.html',
  styleUrl: './cv-template-modern.scss',
})
export class CvTemplateModernComponent {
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

  get initials(): string {
    const n = this.cv.personalInfo.nombre;
    if (!n) return '?';
    return n
      .split(' ')
      .slice(0, 2)
      .map(w => w[0])
      .join('')
      .toUpperCase();
  }
}
