import { TestBed } from '@angular/core/testing';
import { FormControl, FormGroup } from '@angular/forms';
import { describe, expect, it } from 'vitest';

import { flushUi } from '../../../../../testing/flush-ui';
import type { UserStatus } from '../../models/user.model';
import { UserEditorForm, type UserEditorFormGroup } from './user-editor-form';

function editorForm(): UserEditorFormGroup {
  return new FormGroup({
    name: new FormControl('', { nonNullable: true }),
    nameEn: new FormControl('', { nonNullable: true }),
    username: new FormControl('', { nonNullable: true }),
    email: new FormControl('', { nonNullable: true }),
    phone: new FormControl('', { nonNullable: true }),
    roleId: new FormControl<number | null>(null),
    status: new FormControl<UserStatus | null>('active'),
  });
}

describe('UserEditorForm', () => {
  async function render(locale: 'ar' | 'en') {
    TestBed.configureTestingModule({ imports: [UserEditorForm] });
    const fixture = TestBed.createComponent(UserEditorForm);
    fixture.componentRef.setInput('form', editorForm());
    fixture.componentRef.setInput('roles', []);
    fixture.componentRef.setInput('locale', locale);
    fixture.detectChanges();
    await flushUi(fixture);
    return fixture;
  }

  it('renders the English name and username fields in the English view', async () => {
    const fixture = await render('en');
    expect(fixture.nativeElement.querySelector('[formcontrolname="nameEn"]')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('[formcontrolname="username"]')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('[formcontrolname="name"]')).toBeNull();
    expect(fixture.nativeElement.textContent).toContain('User Name');
  });

  it('keeps the English name and username fields out of the Arabic view', async () => {
    const fixture = await render('ar');
    expect(fixture.nativeElement.querySelector('[formcontrolname="name"]')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('[formcontrolname="nameEn"]')).toBeNull();
    expect(fixture.nativeElement.querySelector('[formcontrolname="username"]')).toBeNull();
  });

  it('shows the username validation message once the field has an error', async () => {
    const fixture = await render('en');
    const control = fixture.componentInstance.form().controls.username;
    control.setErrors({ pattern: true });
    control.markAsTouched();
    fixture.changeDetectorRef.markForCheck();
    await flushUi(fixture);
    const error = fixture.nativeElement.querySelector('#user-username-error');
    expect(error).not.toBeNull();
    expect(error.textContent).toContain('Username');
  });
});
