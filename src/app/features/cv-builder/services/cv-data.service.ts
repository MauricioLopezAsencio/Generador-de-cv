import { Injectable, signal } from '@angular/core';
import { CvData, TemplateType } from '../../../models/cv.models';

const STORAGE_KEY = 'cv_generator_data';
const TEMPLATE_KEY = 'cv_generator_template';

const EMPTY_CV: CvData = {
  personalInfo: { nombre: '', email: '', telefono: '', linkedin: '', ciudad: '', perfil: '' },
  experiencia: [],
  educacion: [],
  habilidades: [],
  idiomas: [],
  certificaciones: [],
};

@Injectable({ providedIn: 'root' })
export class CvDataService {
  readonly cvData = signal<CvData>(this.loadFromStorage());
  readonly activeTemplate = signal<TemplateType>(this.loadTemplate());

  update(patch: Partial<CvData>): void {
    this.cvData.update(current => {
      const next = { ...current, ...patch };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch { /* storage no disponible */ }
      return next;
    });
  }

  setTemplate(template: TemplateType): void {
    this.activeTemplate.set(template);
    try {
      localStorage.setItem(TEMPLATE_KEY, template);
    } catch { /* storage no disponible */ }
  }

  private loadFromStorage(): CvData {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(EMPTY_CV);
      return { ...structuredClone(EMPTY_CV), ...JSON.parse(raw) };
    } catch {
      return structuredClone(EMPTY_CV);
    }
  }

  private loadTemplate(): TemplateType {
    try {
      return localStorage.getItem(TEMPLATE_KEY) === 'modern' ? 'modern' : 'classic';
    } catch {
      return 'classic';
    }
  }
}
