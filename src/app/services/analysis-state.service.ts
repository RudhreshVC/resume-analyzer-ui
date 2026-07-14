import { Injectable } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { AtsResponse } from './ats-api.service';

export interface AnalysisResultState {
  resume: File;
  resumeUrl: string;
  safeResumeUrl: SafeResourceUrl;
  jobDescription: string;
  response: AtsResponse;
}

@Injectable({ providedIn: 'root' })
export class AnalysisStateService {
  private state: AnalysisResultState | null = null;

  constructor(private readonly sanitizer: DomSanitizer) {}

  setResult(resume: File, jobDescription: string, response: AtsResponse): void {
    this.clear();
    const resumeUrl = URL.createObjectURL(resume);
    this.state = {
      resume,
      resumeUrl,
      safeResumeUrl: this.sanitizer.bypassSecurityTrustResourceUrl(resumeUrl),
      jobDescription,
      response
    };
  }

  getResult(): AnalysisResultState | null {
    return this.state;
  }

  clear(): void {
    if (this.state?.resumeUrl) {
      URL.revokeObjectURL(this.state.resumeUrl);
    }
    this.state = null;
  }
}
