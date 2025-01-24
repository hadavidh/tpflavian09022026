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

export const DEFAULT_URI = new InjectionToken<string>("Env.Uri")

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({eventCoalescing: true}),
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
