export interface PersonalInfo {
  nombre: string;
  email: string;
  telefono: string;
  linkedin: string;
  ciudad: string;
  foto?: string; // base64 o URL
  perfil: string; // resumen profesional
}

export interface Experience {
  empresa: string;
  puesto: string;
  fechaInicio: string; // YYYY-MM
  fechaFin?: string;   // YYYY-MM — undefined si "actual"
  actual: boolean;
  descripcion: string;
  logros?: string[];
}

export interface Education {
  institucion: string;
  titulo: string;
  campo: string;
  fechaInicio: string; // YYYY
  fechaFin?: string;   // YYYY — undefined si "actual"
  actual: boolean;
}

export type SkillLevel = 'basico' | 'intermedio' | 'avanzado';

export interface Skill {
  nombre: string;
  nivel: SkillLevel;
}

export type LanguageLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2' | 'Nativo';

export interface Language {
  idioma: string;
  nivel: LanguageLevel;
}

export interface Certification {
  nombre: string;
  emisor: string;
  fecha?: string; // YYYY-MM
  url?: string;
}

export type TemplateType = 'classic' | 'modern';

export interface CvData {
  personalInfo: PersonalInfo;
  experiencia: Experience[];
  educacion: Education[];
  habilidades: Skill[];
  idiomas: Language[];
  certificaciones: Certification[];
}
