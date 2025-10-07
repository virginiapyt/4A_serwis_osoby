import { Injectable } from '@angular/core';
import { Osoba } from './osoba';
import { Plec } from './osoba';

@Injectable({
  providedIn: 'root'
})
export class OsobyService {

  constructor() { }

  ludzie:Osoba[]=[
    {
      id: 1,
      imie: 'Ala',
      nazwisko: 'Nowak',
      dataUr: '2005-05-25',
      zdjecie: 'ala.jpg',
      waga: 60,
      wzrost: 160,
      plec: Plec.K
    },
    {
      id:2,
      imie: 'Ola',
      nazwisko: 'Kowalska',
      dataUr: '2011-01-01',
      zdjecie: 'ola.jpg',
      waga: 58,
      wzrost: 161,
      plec: Plec.K
    },
     {
      id:3,
      imie: 'Olek',
      nazwisko: 'Kowalski',
      dataUr: '2011-01-01',
      zdjecie: 'olek.jpg',
      waga: 70,
      wzrost: 181,
      plec: Plec.M
    },{
      id:4,
      imie: 'Romek',
      nazwisko: 'Abacki',
      dataUr: '2011-01-01',
      zdjecie: 'romek.jpg',
      waga: 70,
      wzrost: 181,
      plec: Plec.M
    }
  ]

getLudzie(){
  return this.ludzie
}

}
