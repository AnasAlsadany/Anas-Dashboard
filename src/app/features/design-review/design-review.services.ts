import { Injectable, type EnvironmentProviders, inject, makeEnvironmentProviders, signal } from '@angular/core';
import { type Observable, of, throwError } from 'rxjs';

import type { FileObject } from '../../core/http/api.model';
import { ObjectUrls } from '../../shared/components/product-upload/object-urls';
import type { ProductListQuery as ProductQuery } from '../products/models/product.api';
import type { Product } from '../products/models/product.model';
import { ProductsService } from '../products/services/products.service';
import type { ProjectListQuery } from '../projects/models/project.api';
import type { Project } from '../projects/models/project.model';
import { ProjectsService } from '../projects/services/projects.service';
import type { ServiceLinkedProjectDto, ServiceListName } from '../services/models/service.api';
import type { Service, ServiceLinkedProject } from '../services/models/service.model';
import { ServicesService } from '../services/services/services.service';
import {
  designReviewProducts,
  designReviewProjects,
  designReviewServices,
} from './design-review.mock-data';

type Named = { id: string; name: { ar: string; en: string }; published: boolean };

const SERVICE_LIST_FIELD = {
  needs: 'whyItems',
  solutions: 'solutions',
  stages: 'stages',
  features: 'features',
  sectors: 'sectors',
  faqs: 'faqs',
} as const satisfies Record<ServiceListName, keyof Service>;

function copy<T>(value: T): T {
  return structuredClone(value);
}

function matches(item: Named, query: { search?: string; status?: string }): boolean {
  if (query.status === 'published' && !item.published) {
    return false;
  }
  if (query.status === 'draft' && item.published) {
    return false;
  }
  const search = query.search?.trim().toLowerCase();
  if (!search) {
    return true;
  }
  return `${item.name.ar} ${item.name.en} ${item.id}`.toLowerCase().includes(search);
}

function nextId(prefix: string, items: readonly { id: string }[]): string {
  let stamp = Date.now();
  while (items.some((item) => item.id === `${prefix}-${stamp}`)) {
    stamp += 1;
  }
  return `${prefix}-${stamp}`;
}

function numericId(id: string): number {
  let hash = 0;
  for (const char of id) {
    hash = (hash * 33 + char.charCodeAt(0)) % 1_000_000_007;
  }
  return hash;
}

function missing(id: string): Observable<never> {
  return throwError(() => new Error(`Design review record was not found: ${id}`));
}

@Injectable()
export class DesignReviewProjectsService {
  private readonly objectUrls = inject(ObjectUrls);
  private readonly records = signal<Project[]>(copy(designReviewProjects) as Project[]);
  readonly catalogVisible = signal(true);

  list(query: ProjectListQuery = {}): Observable<Project[]> {
    return of(copy(this.records().filter((item) => matches(item, query))));
  }

  listAll(query: Omit<ProjectListQuery, 'page'> = {}): Observable<Project[]> {
    return this.list(query);
  }

  get(id: string): Observable<Project | null> {
    const match = this.records().find((item) => item.id === id);
    return of(match ? copy(match) : null);
  }

  save(project: Project): Observable<Project> {
    const next = copy(project);
    next.id = next.id || nextId('project', this.records());
    next.code = next.code || next.id.slice(-5);
    const previous = this.records().find((item) => item.id === next.id) ?? null;
    this.objectUrls.sync(previous, next);
    this.records.update((items) => {
      const index = items.findIndex((item) => item.id === next.id);
      if (index === -1) {
        return [copy(next), ...items];
      }
      return items.map((item) => (item.id === next.id ? copy(next) : item));
    });
    return of(copy(next));
  }

  setPublished(id: string, published: boolean): Observable<Project> {
    const current = this.records().find((item) => item.id === id);
    if (!current) {
      return missing(id);
    }
    const next = { ...current, published };
    this.records.update((items) => items.map((item) => (item.id === id ? next : item)));
    return of(copy(next));
  }

  remove(id: string): Observable<void> {
    const previous = this.records().find((item) => item.id === id) ?? null;
    this.objectUrls.sync(previous, null);
    this.records.update((items) => items.filter((item) => item.id !== id));
    return of(undefined);
  }

  loadCatalogVisibility(): Observable<boolean> {
    return of(this.catalogVisible());
  }

  toggleCatalog(): void {
    this.catalogVisible.update((visible) => !visible);
  }
}

@Injectable()
export class DesignReviewProductsService {
  private readonly objectUrls = inject(ObjectUrls);
  private readonly records = signal<Product[]>(copy(designReviewProducts) as Product[]);
  readonly catalogVisible = signal(true);

  list(query: ProductQuery = {}): Observable<Product[]> {
    return of(copy(this.records().filter((item) => matches(item, query))));
  }

  listAll(query: Omit<ProductQuery, 'page'> = {}): Observable<Product[]> {
    return this.list(query);
  }

  get(id: string): Observable<Product | null> {
    const match = this.records().find((item) => item.id === id);
    return of(match ? copy(match) : null);
  }

  save(product: Product): Observable<Product> {
    const next = copy(product);
    next.id = next.id || nextId('product', this.records());
    next.code = next.code || next.id.slice(-5);
    const previous = this.records().find((item) => item.id === next.id) ?? null;
    this.objectUrls.sync(previous, next);
    this.records.update((items) => {
      const index = items.findIndex((item) => item.id === next.id);
      if (index === -1) {
        return [copy(next), ...items];
      }
      return items.map((item) => (item.id === next.id ? copy(next) : item));
    });
    return of(copy(next));
  }

  setPublished(id: string, published: boolean): Observable<Product> {
    const current = this.records().find((item) => item.id === id);
    if (!current) {
      return missing(id);
    }
    const next = { ...current, published };
    this.records.update((items) => items.map((item) => (item.id === id ? next : item)));
    return of(copy(next));
  }

  remove(id: string): Observable<void> {
    const previous = this.records().find((item) => item.id === id) ?? null;
    this.objectUrls.sync(previous, null);
    this.records.update((items) => items.filter((item) => item.id !== id));
    return of(undefined);
  }

  loadCatalogVisibility(): Observable<boolean> {
    return of(this.catalogVisible());
  }

  toggleCatalog(): void {
    this.catalogVisible.update((visible) => !visible);
  }
}

@Injectable()
export class DesignReviewServicesService {
  private readonly objectUrls = inject(ObjectUrls);
  private readonly records = signal<Service[]>(copy(designReviewServices) as Service[]);

  list(): Observable<Service[]> {
    return of(copy(this.records()));
  }

  get(id: string): Observable<Service | null> {
    const match = this.records().find((item) => item.id === id);
    return of(match ? copy(match) : null);
  }

  save(service: Service): Observable<Service> {
    const next = copy(service);
    next.id = next.id || nextId('service', this.records());
    next.code = next.code || next.id.slice(-5);
    next.linkedProjects = next.linkedProjects ? [...next.linkedProjects] : [];
    const previous = this.records().find((item) => item.id === next.id) ?? null;
    this.objectUrls.sync(previous, next);
    this.records.update((items) => {
      const index = items.findIndex((item) => item.id === next.id);
      if (index === -1) {
        return [copy(next), ...items];
      }
      return items.map((item) => (item.id === next.id ? copy(next) : item));
    });
    return of(copy(next));
  }

  setPublished(id: string, published: boolean): Observable<Service> {
    const current = this.records().find((item) => item.id === id);
    if (!current) {
      return missing(id);
    }
    const next = { ...current, published };
    this.records.update((items) => items.map((item) => (item.id === id ? next : item)));
    return of(copy(next));
  }

  remove(id: string): Observable<void> {
    const previous = this.records().find((item) => item.id === id) ?? null;
    this.objectUrls.sync(previous, null);
    this.records.update((items) => items.filter((item) => item.id !== id));
    return of(undefined);
  }

  removeListItem(serviceId: string, list: ServiceListName, itemId: string): Observable<void> {
    const field = SERVICE_LIST_FIELD[list];
    this.records.update((items) =>
      items.map((item) => {
        if (item.id !== serviceId) {
          return item;
        }
        const rows = item[field];
        if (!Array.isArray(rows)) {
          return item;
        }
        return {
          ...item,
          [field]: rows.filter((row: { id: string }) => row.id !== itemId),
        };
      }),
    );
    return of(undefined);
  }

  setProjectVisible(
    serviceId: string,
    projectId: string,
    visible: boolean,
  ): Observable<ServiceLinkedProjectDto> {
    let linked: ServiceLinkedProject | undefined;
    this.records.update((items) =>
      items.map((item) => {
        if (item.id !== serviceId) {
          return item;
        }
        return {
          ...item,
          linkedProjects: item.linkedProjects.map((project) => {
            if (project.id !== projectId) {
              return project;
            }
            linked = { ...project, visible };
            return linked;
          }),
        };
      }),
    );
    return of(linkedProjectDto(linked, projectId, visible));
  }

  reorder(ids: readonly string[]): Observable<void> {
    this.records.update((items) => {
      const byId = new Map(items.map((item) => [item.id, item]));
      const ordered = ids.flatMap((id) => {
        const item = byId.get(id);
        return item ? [item] : [];
      });
      const rest = items.filter((item) => !ids.includes(item.id));
      return [...ordered, ...rest];
    });
    return of(undefined);
  }
}

function linkedProjectDto(
  project: ServiceLinkedProject | undefined,
  projectId: string,
  visible: boolean,
): ServiceLinkedProjectDto {
  return {
    id: numericId(projectId),
    title: { ar: project?.title.ar ?? null, en: project?.title.en ?? null },
    description: { ar: project?.description.ar ?? null, en: project?.description.en ?? null },
    cover: null satisfies FileObject | null,
    status: project?.published ? 'published' : 'draft',
    is_visible: visible,
    sort_order: 0,
  };
}

export function provideDesignReviewServices(): EnvironmentProviders {
  return makeEnvironmentProviders([
    DesignReviewProjectsService,
    DesignReviewProductsService,
    DesignReviewServicesService,
    { provide: ProjectsService, useExisting: DesignReviewProjectsService },
    { provide: ProductsService, useExisting: DesignReviewProductsService },
    { provide: ServicesService, useExisting: DesignReviewServicesService },
  ]);
}
