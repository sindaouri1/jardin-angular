import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { ListJardinComponent } from './components/list-jardin/list-jardin';
import { AddJardinComponent } from './components/add-jardin/add-jardin';
import { EditJardinComponent } from './components/edit-jardin/edit-jardin';
import { Routes } from '@angular/router';

const routes: Routes = [
  { path: '', component: ListJardinComponent },
  { path: 'add', component: AddJardinComponent },
  { path: 'edit/:id', component: EditJardinComponent },
  { path: '**', redirectTo: '' }
];

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient()
  ]
};