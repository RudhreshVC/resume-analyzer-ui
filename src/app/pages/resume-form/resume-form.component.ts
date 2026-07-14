import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import { AnalysisStateService } from '../../services/analysis-state.service';
import { AtsApiService } from '../../services/ats-api.service';

@Component({
  selector: 'app-resume-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './resume-form.component.html',
  styleUrl: './resume-form.component.css'
})
export class ResumeFormComponent {
  selectedResume: File | null = null;
  jobDescription = '';
  fileError = '';
  submitError = '';
  isSubmitting = false;

  private readonly acceptedTypes = new Set([
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ]);

  constructor(
    private readonly atsApi: AtsApiService,
    private readonly analysisState: AnalysisStateService,
    private readonly router: Router
  ) {}

  get canSubmit(): boolean {
    return !!this.selectedResume && this.jobDescription.trim().length > 0 && !this.isSubmitting;
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    this.fileError = '';
    this.selectedResume = null;

    if (!file) {
      return;
    }

    const isAcceptedExtension = /.(pdf|doc|docx)$/i.test(file.name);
    if (!this.acceptedTypes.has(file.type) && !isAcceptedExtension) {
      this.fileError = 'Please upload a PDF, DOC, or DOCX resume.';
      input.value = '';
      return;
    }

    this.selectedResume = file;
  }

  submit(): void {
    if (!this.selectedResume || !this.jobDescription.trim()) {
      this.submitError = 'Please upload a resume and enter the job description.';
      return;
    }

    this.submitError = '';
    this.isSubmitting = true;

    this.atsApi.analyzeResume(this.selectedResume, this.jobDescription.trim())
      .pipe(finalize(() => this.isSubmitting = false))
      .subscribe({
        next: (response) => {
          this.analysisState.setResult(this.selectedResume as File, this.jobDescription.trim(), response);
          this.router.navigate(['/result']);
        },
        error: () => {
          this.submitError = 'Unable to analyze the resume right now. Please try again after connecting the backend API.';
        }
      });
  }
}
