import {
  ApplicationConfig,
  inject,
  InjectionToken,
  provideAppInitializer,
  provideEnvironmentInitializer,
  provideZoneChangeDetection
} from '@angular/core';
import {provideRouter} from '@angular/router';

import {routes} from './app.routes';
import {HttpClient, provideHttpClient} from '@angular/common/http';
import {provideAnimationsAsync} from '@angular/platform-browser/animations/async';
import {providePrimeNG} from 'primeng/config';
import Aura from '@primeng/themes/aura'

export const DEFAULT_URI = new InjectionToken<string>("Env.Uri")

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({eventCoalescing: true}),
    provideAnimationsAsync(),
    providePrimeNG({
      ripple: true,
      theme: {
        preset: Aura,
        options: {
          darkModeSelector: ".dark"
        }
      }
    }),
    provideRouter(routes),
    provideHttpClient(),
    provideAppInitializer(() => {
      console.log("APP")
    }),
    provideEnvironmentInitializer(() => {
      console.log("ENV")
      const $http = inject(HttpClient)
      console.log($http)
      document.documentElement.setAttribute('theme', 'dark');
    })
  ]
};
