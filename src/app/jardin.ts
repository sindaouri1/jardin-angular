export interface Jardin {
  id: string;
  adresse: string;        // minimum 5 caractères
  surface: number;        // minimum 50
  dateEntretien: Date;
  statut: boolean;
}
