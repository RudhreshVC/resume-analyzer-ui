import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface AtsResponse {
  ats_score: number;
  pros: string[];
  cons: string[];
}

@Injectable({ providedIn: 'root' })
export class AtsApiService {
  private readonly apiUrl = 'http://localhost:8000/resume/evaluate';

  constructor(private readonly http: HttpClient) {}

  analyzeResume(resume: File, jobDescription: string): Observable<AtsResponse> {
    const formData = new FormData();
    formData.append('resume', resume);
    formData.append('job_description', jobDescription);
    return this.http.post<AtsResponse>(this.apiUrl, formData);
  }
}
