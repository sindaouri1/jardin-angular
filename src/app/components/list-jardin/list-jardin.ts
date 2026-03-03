import { Component, OnInit } from '@angular/core';
import { JardinService } from '../../services/jardin.service';
import { Router } from '@angular/router';
import { Jardin } from '../../jardin';

@Component({
  selector: 'app-list-jardin',
  templateUrl: './list-jardin.html',
  styleUrls: ['./list-jardin.css']
})
export class ListJardinComponent implements OnInit {
  jardins: Jardin[] = [];

  constructor(private jardinService: JardinService, private router: Router) {}

  ngOnInit(): void {
    this.loadJardins();
  }

  loadJardins() {
    this.jardinService.getJardins().subscribe({
      next: (data: Jardin[]) => this.jardins = data,
      error: (err) => console.error(err)
    });
  }

  editJardin(id: string) {
    this.router.navigate(['/edit', id]);
  }

  deleteJardin(id: string) {
    this.jardinService.deleteJardin(id).subscribe({
      next: () => this.jardins = this.jardins.filter(j => j.id !== id),
      error: (err) => console.error(err)
    });
  }
}