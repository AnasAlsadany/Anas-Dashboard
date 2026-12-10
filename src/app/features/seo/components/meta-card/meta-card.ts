import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  effect,
  inject,
  input,
  signal,
  untracked,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { IconField } from 'primeng/iconfield';
import { InputIcon } from 'primeng/inputicon';
import { InputText } from 'primeng/inputtext';
import { Textarea } from 'primeng/textarea';

import { LanguageService } from '../../../../core/services/language.service';
import { DESCRIPTION_MAX, SEO_PAGES, type SeoLocale } from '../../models/seo.model';
import { SeoService } from '../../services/seo.service';
import { SeoPanel } from '../seo-panel/seo-panel';

@Component({
  selector: 'app-meta-card',
  imports: [ReactiveFormsModule, SeoPanel, InputText, IconField, InputIcon, Textarea],
  templateUrl: './meta-card.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MetaCard {
  readonly pageId = input.required<string>();

  readonly editable = input(true);
  readonly max = DESCRIPTION_MAX;

  private readonly seo = inject(SeoService);
  private readonly destroyRef = inject(DestroyRef);
  readonly lang = inject(LanguageService);
  readonly locale = signal<SeoLocale>(this.lang.language());
  readonly keywordTags = signal<string[]>([]);
  readonly form = inject(FormBuilder).nonNullable.group({
    metaTitle: '',
    slug: '',
    keywords: '',
    description: '',
  });

  constructor() {
    effect(() => {
      if (this.editable()) {
        this.form.enable({ emitEvent: false });
      } else {
        this.form.disable({ emitEvent: false });
      }
    });

    effect(() => {
      const pageId = this.pageId();
      const locale = this.locale();
      this.seo.revision();
      const content = untracked(() => this.seo.content(pageId, locale));
      untracked(() => {
        this.keywordTags.set(parseKeywords(content.keywords));
        this.form.reset(
          {
            metaTitle: content.metaTitle,
            slug: content.slug,
            keywords: '',
            description: content.description,
          },
          { emitEvent: false },
        );
      });
    });

    this.form.controls.slug.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((value) => {
        const slug = toSlug(value ?? '');
        if (slug !== value) {
          this.form.controls.slug.setValue(slug, { emitEvent: false });
        }
      });

    this.form.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((value) => {
      this.seo.patch(this.pageId(), this.locale(), {
        metaTitle: value.metaTitle ?? '',
        slug: toSlug(value.slug ?? ''),
        keywords: this.keywordValue(value.keywords ?? ''),
        description: (value.description ?? '').slice(0, DESCRIPTION_MAX),
      });
    });
  }

  text(key: string): string {
    const page = SEO_PAGES.find((item) => item.id === this.pageId());
    const name = page ? (this.lang.lookup(page.labelKey, this.locale()) ?? '') : '';
    return (this.lang.lookup(key, this.locale()) ?? key).replaceAll('{page}', name);
  }

  normalizeSlug(): void {
    const control = this.form.controls.slug;
    const slug = toSlug(control.value ?? '').replace(/^-+|-+$/g, '');
    if (slug !== control.value) {
      control.setValue(slug);
    }
  }

  addKeyword(): void {
    if (!this.editable()) {
      return;
    }
    const control = this.form.controls.keywords;
    const incoming = parseKeywords(control.value ?? '');
    if (!incoming.length) {
      return;
    }
    const tags = [...this.keywordTags()];
    for (const tag of incoming) {
      if (!tags.includes(tag)) {
        tags.push(tag);
      }
    }
    this.keywordTags.set(tags);
    control.setValue('', { emitEvent: false });
    this.persistKeywords();
  }

  removeKeyword(tag: string): void {
    if (!this.editable()) {
      return;
    }
    this.keywordTags.set(this.keywordTags().filter((item) => item !== tag));
    this.persistKeywords();
  }

  onKeywordKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' || event.key === ',') {
      event.preventDefault();
      this.addKeyword();
    }
  }

  private persistKeywords(): void {
    this.seo.patch(this.pageId(), this.locale(), {
      keywords: this.keywordTags().join(', '),
    });
  }

  private keywordValue(draft: string): string {
    const tags = [...this.keywordTags()];
    for (const tag of parseKeywords(draft)) {
      if (!tags.includes(tag)) {
        tags.push(tag);
      }
    }
    return tags.join(', ');
  }

  count(): number {
    return this.seo.content(this.pageId(), this.locale()).description.length;
  }
}

function parseKeywords(value: string): string[] {
  return value
    .split(',')
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
}

function toSlug(value: string): string {
  return value
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}
