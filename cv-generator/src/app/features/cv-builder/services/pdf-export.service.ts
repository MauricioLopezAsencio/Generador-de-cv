import { Injectable, inject, signal } from '@angular/core';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { CvDataService } from './cv-data.service';

@Injectable({ providedIn: 'root' })
export class PdfExportService {
  private readonly cvDataService = inject(CvDataService);

  readonly isExporting = signal(false);

  async export(): Promise<void> {
    if (this.isExporting()) return;
    this.isExporting.set(true);

    const wrapper = document.getElementById('cv-preview-root');

    try {
      if (!wrapper) throw new Error('Elemento de vista previa no encontrado');

      const template = wrapper.querySelector<HTMLElement>('.cv-classic, .cv-modern');
      if (!template) throw new Error('Plantilla no encontrada en el DOM');

      // Quitar restricciones de scroll para capturar el documento completo
      wrapper.style.setProperty('max-height', 'none');
      wrapper.style.setProperty('overflow-y', 'visible');

      // Esperar dos frames para que el navegador aplique los estilos y rehaga el layout
      await new Promise<void>(resolve =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
      );

      const canvas = await html2canvas(template, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        logging: false,
      });

      const imgData = canvas.toDataURL('image/png');

      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = pageWidth;
      const imgHeight = (canvas.height / canvas.width) * imgWidth;

      // Primera página
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);

      // Páginas adicionales si el CV es largo
      let heightLeft = imgHeight - pageHeight;
      let offset = pageHeight;
      while (heightLeft > 0) {
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, -offset, imgWidth, imgHeight);
        offset += pageHeight;
        heightLeft -= pageHeight;
      }

      const nombre = this.cvDataService.cvData().personalInfo.nombre.trim();
      const filename = nombre ? `${nombre.replace(/\s+/g, '_')}_CV.pdf` : 'mi_cv.pdf';
      pdf.save(filename);
    } catch (err) {
      console.error('[PdfExportService] Error al exportar:', err);
    } finally {
      this.isExporting.set(false);
      if (wrapper) {
        wrapper.style.removeProperty('max-height');
        wrapper.style.removeProperty('overflow-y');
      }
    }
  }
}
