import {
  type ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter, TitleStrategy, withComponentInputBinding } from '@angular/router';
import { MessageService } from 'primeng/api';
import { providePrimeNG } from 'primeng/config';

import { environment } from '../environments/environment';
import { provideDesignReviewServices } from './features/design-review/design-review.services';
import { routes } from './app.routes';
import { AuthService } from './core/auth/auth.service';
import { apiInterceptor } from './core/interceptors/api.interceptor';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { LanguageService } from './core/services/language.service';
import { LayoutService } from './core/services/layout.service';
import { AppTitleStrategy } from './core/services/title.strategy';
import { AppTheme } from './core/theme/app-theme';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withInterceptors([apiInterceptor, authInterceptor])),
    providePrimeNG({
      theme: {
        preset: AppTheme,
        options: {
          darkModeSelector: false,
        },
      },
    }),
    MessageService,
    { provide: TitleStrategy, useClass: AppTitleStrategy },
    ...(!environment.production && environment.skipAuth ? [provideDesignReviewServices()] : []),

    provideAppInitializer(() => {
      inject(LanguageService);
      inject(LayoutService);
      if (!environment.production && environment.skipAuth) {
        inject(AuthService).enableDesignPreview();
      }
    }),
  ],
};
