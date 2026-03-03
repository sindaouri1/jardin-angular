// src/app/app-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// ❌ Ancien (manque le sous-dossier)
// import { ListJardinComponent } from './components/list-jardin.component';

// ✅ Corriger par
import { ListJardinComponent } from './components/list-jardin/list-jardin';
import { AddJardinComponent } from './components/add-jardin/add-jardin';
import { EditJardinComponent } from './components/edit-jardin/edit-jardin';

export const routes: Routes = [
  { path: '', component: ListJardinComponent },
  { path: 'add', component: AddJardinComponent },
  { path: 'edit/:id', component: EditJardinComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
