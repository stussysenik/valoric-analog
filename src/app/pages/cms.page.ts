import { Component, type OnInit, type OnDestroy, inject } from '@angular/core';
import { ValoricAppService } from '../services/valoric-app.service';
import { BuilderViewComponent } from '../components/builder-view.component';

@Component({
  selector: 'app-cms',
  imports: [BuilderViewComponent],
  template: `<app-builder-view />`,
})
export default class CmsPage implements OnInit, OnDestroy {
  private svc = inject(ValoricAppService);

  ngOnInit(): void {
    this.svc.init();
  }

  ngOnDestroy(): void {
    this.svc.destroy();
  }
}
