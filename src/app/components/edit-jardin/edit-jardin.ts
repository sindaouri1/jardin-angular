import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { JardinService } from '../../services/jardin.service';
import { Jardin } from '../../jardin';

@Component({
  selector: 'app-edit-jardin',
  templateUrl: './edit-jardin.html',
  styleUrls: ['./edit-jardin.css'] // ajouter si tu as un CSS
})
export class EditJardinComponent implements OnInit {
  jardinForm!: FormGroup;
  id!: string;

  constructor(
    private route: ActivatedRoute,
    private jardinService: JardinService,
    private fb: FormBuilder,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Récupérer l'id du jardin depuis l'URL
    this.id = this.route.snapshot.paramMap.get('id')!;

    // Initialiser le formulaire
    this.jardinForm = this.fb.group({
      id: [{ value: '', disabled: true }],
      adresse: ['', [Validators.required, Validators.minLength(5)]],
      surface: ['', [Validators.required, Validators.min(50)]],
      dateEntretien: ['', Validators.required],
      statut: [false]
    });

    // Charger le jardin depuis le service
    this.jardinService.getJardinById(this.id).subscribe((jardin) => {
      if (jardin) {
        this.jardinForm.patchValue(jardin);
      }
    });
  }

  onSubmit() {
    if (this.jardinForm.valid) {
      const updatedJardin: Jardin = {
        id: this.id,
        ...this.jardinForm.getRawValue()
      };

      this.jardinService.updateJardin(updatedJardin).subscribe(() => {
        this.router.navigate(['/']);
      });
    }
  }
}