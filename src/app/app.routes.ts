import { Routes } from '@angular/router';
import { HomePage } from './home-page';
import { SectionPage } from './section-page';

export const routes: Routes = [
  { path: '', component: HomePage, title: 'مقاليد السماوات والأرض مع حصن المؤمن' },
  { path: 'section/:slug', component: SectionPage },
  { path: '**', redirectTo: '' },
];
