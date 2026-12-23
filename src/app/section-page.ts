import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { SECTIONS } from './library-sections';

@Component({
  selector: 'app-section-page',
  imports: [RouterLink],
  templateUrl: './section-page.html',
  styleUrl: './section-page.css',
})
export class SectionPage {
  private readonly route = inject(ActivatedRoute);
  protected readonly section = toSignal(
    this.route.paramMap.pipe(
      map((params) => SECTIONS.find((item) => item.slug === params.get('slug'))),
    ),
    { initialValue: undefined },
  );
}
