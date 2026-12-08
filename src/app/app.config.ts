import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { AuthInterceptor } from './core/interceptors/auth.interceptors';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { routes } from './app.routes';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { errorInterceptor } from './core/interceptors/error.interceptor';
export const appConfig: ApplicationConfig = {
  providers: [
  provideRouter(routes, withComponentInputBinding()),
  provideHttpClient(withInterceptors([AuthInterceptor, errorInterceptor]))
]
};
