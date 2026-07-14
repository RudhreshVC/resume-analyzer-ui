import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AnalysisResultState, AnalysisStateService } from '../../services/analysis-state.service';

@Component({
  selector: 'app-result',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './result.component.html',
  styleUrl: './result.component.css'
})
export class ResultComponent implements OnInit {
  result: AnalysisResultState | null = null;

  constructor(
    private readonly analysisState: AnalysisStateService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.result = this.analysisState.getResult();
    if (!this.result) {
      this.router.navigate(['/']);
    }
  }

  get isPdfResume(): boolean {
    return this.result?.resume.type === 'application/pdf' || /.pdf$/i.test(this.result?.resume.name ?? '');
  }
}
