import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { JardinService } from '../../services/jardin.service';


@Component({
  selector: 'app-add-jardin',
  templateUrl: './add-jardin.html',
})

export class AddJardinComponent implements OnInit {
  jardinForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private jardinService: JardinService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Initialisation du formulaire
    this.jardinForm = this.fb.group({
      adresse: ['', Validators.required],
      surface: ['', Validators.required],
      dateEntretien: ['', Validators.required],
      statut: [true]
    });
  }

  onSubmit(): void {
    if (this.jardinForm.valid) {
      this.jardinService.createJardin(this.jardinForm.value).subscribe(() => {
        // Redirection vers la liste après création
        this.router.navigate(['/']);
      });
    }
  }
}