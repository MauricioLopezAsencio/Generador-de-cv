import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatStepperModule } from '@angular/material/stepper';
import { Subject, debounceTime, takeUntil } from 'rxjs';
import { CertificationsStepComponent } from '../../components/certifications-step/certifications-step';
import { CvPreviewComponent } from '../../components/cv-preview/cv-preview';
import { TemplateSelectorComponent } from '../../components/template-selector/template-selector';
import { EducationStepComponent } from '../../components/education-step/education-step';
import { ExperienceStepComponent } from '../../components/experience-step/experience-step';
import { LanguagesStepComponent } from '../../components/languages-step/languages-step';
import { PersonalInfoStepComponent } from '../../components/personal-info-step/personal-info-step';
import { SkillsStepComponent } from '../../components/skills-step/skills-step';
import { CvDataService } from '../../services/cv-data.service';
import { PdfExportService } from '../../services/pdf-export.service';
import {
  Certification,
  Education,
  Experience,
  Language,
  PersonalInfo,
  Skill,
} from '../../../../models/cv.models';

@Component({
  selector: 'app-cv-builder-page',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatStepperModule,
    MatButtonModule,
    MatIconModule,
    PersonalInfoStepComponent,
    ExperienceStepComponent,
    EducationStepComponent,
    SkillsStepComponent,
    LanguagesStepComponent,
    CertificationsStepComponent,
    CvPreviewComponent,
    TemplateSelectorComponent,
  ],
  templateUrl: './cv-builder-page.html',
  styleUrl: './cv-builder-page.scss',
})
export class CvBuilderPageComponent implements OnInit, OnDestroy {
  readonly previewOpen = signal(false);

  personalInfoForm!: FormGroup;
  experienciaForm!: FormGroup;
  educacionForm!: FormGroup;
  habilidadesForm!: FormGroup;
  idiomasForm!: FormGroup;
  certificacionesForm!: FormGroup;

  private readonly destroy$ = new Subject<void>();

  constructor(
    private readonly fb: FormBuilder,
    private readonly cvDataService: CvDataService,
    readonly pdfExport: PdfExportService,
  ) {}

  ngOnInit(): void {
    this.buildForms();
    this.restoreFromService();
    this.syncToService();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  get experienciaItems(): FormArray {
    return this.experienciaForm.get('items') as FormArray;
  }
  get educacionItems(): FormArray {
    return this.educacionForm.get('items') as FormArray;
  }
  get habilidadesItems(): FormArray {
    return this.habilidadesForm.get('items') as FormArray;
  }
  get idiomasItems(): FormArray {
    return this.idiomasForm.get('items') as FormArray;
  }
  get certificacionesItems(): FormArray {
    return this.certificacionesForm.get('items') as FormArray;
  }

  addExperiencia(): void {
    this.experienciaItems.push(this.newExperienciaGroup());
  }
  removeExperiencia(i: number): void {
    this.experienciaItems.removeAt(i);
  }

  addEducacion(): void {
    this.educacionItems.push(this.newEducacionGroup());
  }
  removeEducacion(i: number): void {
    this.educacionItems.removeAt(i);
  }

  addHabilidad(): void {
    this.habilidadesItems.push(this.newHabilidadGroup());
  }
  removeHabilidad(i: number): void {
    this.habilidadesItems.removeAt(i);
  }

  addIdioma(): void {
    this.idiomasItems.push(this.newIdiomaGroup());
  }
  removeIdioma(i: number): void {
    this.idiomasItems.removeAt(i);
  }

  addCertificacion(): void {
    this.certificacionesItems.push(this.newCertificacionGroup());
  }
  removeCertificacion(i: number): void {
    this.certificacionesItems.removeAt(i);
  }

  newExperienciaGroup(data?: Partial<Experience>): FormGroup {
    return this.fb.group({
      empresa: [data?.empresa ?? '', Validators.required],
      puesto: [data?.puesto ?? '', Validators.required],
      fechaInicio: [data?.fechaInicio ?? '', Validators.required],
      fechaFin: [data?.fechaFin ?? ''],
      actual: [data?.actual ?? false],
      descripcion: [data?.descripcion ?? ''],
    });
  }

  newEducacionGroup(data?: Partial<Education>): FormGroup {
    return this.fb.group({
      institucion: [data?.institucion ?? '', Validators.required],
      titulo: [data?.titulo ?? '', Validators.required],
      campo: [data?.campo ?? ''],
      fechaInicio: [data?.fechaInicio ?? '', Validators.required],
      fechaFin: [data?.fechaFin ?? ''],
      actual: [data?.actual ?? false],
    });
  }

  newHabilidadGroup(data?: Partial<Skill>): FormGroup {
    return this.fb.group({
      nombre: [data?.nombre ?? '', Validators.required],
      nivel: [data?.nivel ?? 'intermedio', Validators.required],
    });
  }

  newIdiomaGroup(data?: Partial<Language>): FormGroup {
    return this.fb.group({
      idioma: [data?.idioma ?? '', Validators.required],
      nivel: [data?.nivel ?? 'B2', Validators.required],
    });
  }

  newCertificacionGroup(data?: Partial<Certification>): FormGroup {
    return this.fb.group({
      nombre: [data?.nombre ?? '', Validators.required],
      emisor: [data?.emisor ?? ''],
      fecha: [data?.fecha ?? ''],
      url: [data?.url ?? ''],
    });
  }

  private buildForms(): void {
    this.personalInfoForm = this.fb.group({
      nombre: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telefono: ['', Validators.required],
      linkedin: [''],
      ciudad: ['', Validators.required],
      foto: [''],
      perfil: ['', Validators.required],
    });
    this.experienciaForm = this.fb.group({ items: this.fb.array([]) });
    this.educacionForm = this.fb.group({ items: this.fb.array([]) });
    this.habilidadesForm = this.fb.group({ items: this.fb.array([]) });
    this.idiomasForm = this.fb.group({ items: this.fb.array([]) });
    this.certificacionesForm = this.fb.group({ items: this.fb.array([]) });
  }

  private restoreFromService(): void {
    const data = this.cvDataService.cvData();
    if (data.personalInfo.nombre) {
      this.personalInfoForm.patchValue(data.personalInfo);
    }
    data.experiencia.forEach(e => this.experienciaItems.push(this.newExperienciaGroup(e)));
    data.educacion.forEach(e => this.educacionItems.push(this.newEducacionGroup(e)));
    data.habilidades.forEach(h => this.habilidadesItems.push(this.newHabilidadGroup(h)));
    data.idiomas.forEach(i => this.idiomasItems.push(this.newIdiomaGroup(i)));
    data.certificaciones.forEach(c => this.certificacionesItems.push(this.newCertificacionGroup(c)));
  }

  private syncToService(): void {
    this.personalInfoForm.valueChanges.pipe(debounceTime(300), takeUntil(this.destroy$)).subscribe(
      v => this.cvDataService.update({ personalInfo: v as PersonalInfo }),
    );
    this.experienciaForm.valueChanges.pipe(debounceTime(300), takeUntil(this.destroy$)).subscribe(
      v => this.cvDataService.update({ experiencia: v.items as Experience[] }),
    );
    this.educacionForm.valueChanges.pipe(debounceTime(300), takeUntil(this.destroy$)).subscribe(
      v => this.cvDataService.update({ educacion: v.items as Education[] }),
    );
    this.habilidadesForm.valueChanges.pipe(debounceTime(300), takeUntil(this.destroy$)).subscribe(
      v => this.cvDataService.update({ habilidades: v.items as Skill[] }),
    );
    this.idiomasForm.valueChanges.pipe(debounceTime(300), takeUntil(this.destroy$)).subscribe(
      v => this.cvDataService.update({ idiomas: v.items as Language[] }),
    );
    this.certificacionesForm.valueChanges.pipe(debounceTime(300), takeUntil(this.destroy$)).subscribe(
      v => this.cvDataService.update({ certificaciones: v.items as Certification[] }),
    );
  }
}
