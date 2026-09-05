import { Component, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { type DemoConfig, axiomDemo, demos } from '@valoric/kernel/demos';
import { PipelineVisualizationComponent } from './pipeline-visualization.component';

@Component({
  selector: 'app-demo-showcase',
  imports: [CommonModule, RouterLink, PipelineVisualizationComponent],
  templateUrl: './demo-showcase.component.html',
})
export class DemoShowcaseComponent {
  select = output<DemoConfig>();

  protected readonly heroDemo = axiomDemo;
  protected readonly archivedDemos = demos.filter((d) => d.id !== 'pulse');

  protected pipelineIntent = signal(
    'a product studio called Axiom with typed IR, compile-time fold, edge wiring, role semantics',
  );
  protected showPipeline = signal(true);
  protected showArchived = signal(false);

  protected readonly pipelineExamples = [
    'a product studio called Axiom with typed IR, compile-time fold, edge wiring',
    'a saas called Pulse with typed IR, edge runtime, BYOK keys, and version history',
    'a restaurant called Marios with pizza pasta salad burrata bruschetta',
    'a shop called Goods with t-shirt hoodie cap mug sticker pack',
    'a portfolio for Studio North with branding web app editorial motion',
    'a fitness studio called Move with yoga HIIT strength pilates boxing',
  ];

  demoIntent = input<string>();
}
