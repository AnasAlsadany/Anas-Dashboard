import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';

import { Breadcrumbs } from './breadcrumbs';

@Component({ template: '' })
class Blank {}

describe('Breadcrumbs', () => {
  it('renders two crumbs that share a url without a duplicate-key warning', async () => {
    TestBed.configureTestingModule({
      imports: [Breadcrumbs],
      providers: [
        provideRouter([
          {
            path: 'projects',
            data: { breadcrumb: 'project.crumbManage' },
            children: [
              {
                path: 'new',
                component: Blank,
                data: { breadcrumb: 'project.add', breadcrumbParent: 'project.manage' },
              },
            ],
          },
        ]),
      ],
    });
    const spy = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    await TestBed.inject(Router).navigateByUrl('/projects/new');
    const fixture = TestBed.createComponent(Breadcrumbs);
    fixture.detectChanges();
    const links = fixture.nativeElement.querySelectorAll('a');
    expect(links.length).toBe(3);
    const noted = [...spy.mock.calls, ...error.mock.calls].flat().join(' ');
    expect(noted).not.toContain('NG0955');
    spy.mockRestore();
    error.mockRestore();
  });
});
