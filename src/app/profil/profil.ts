import { Component } from '@angular/core';

@Component({
  selector: 'app-profil',
  imports: [],
  templateUrl: './profil.html',
  styleUrl: './profil.css',
})
export class Profil {
  nom: string = 'MOUJIB';
  prenom: string = 'Nassima';
  email: string = 'nasimamoujib@gmail.com';
  niveau: string = 'Première année cycle d\'ingénieur ILISI';
}
