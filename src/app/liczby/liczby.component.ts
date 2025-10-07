import { Component } from '@angular/core';
import { KalkulatorService } from '../kalkulator.service';
@Component({
  selector: 'app-liczby',
  standalone: true,
  imports: [],
  templateUrl: './liczby.component.html',
  styleUrl: './liczby.component.css'
})
export class LiczbyComponent {

  suma = 0

  licznik =0

  constructor(private serwis:KalkulatorService){
    //podczas budowania aplikacji konstruktor oblicza sumę
    //nie potrzebujemy innego zdarzenia
      this.suma = this.serwis.dodaj(3,4,1,1,4)
      this.licznik = this.serwis.getLicznik()

  }
//metoda powieksz należy do komponentu, ale używa kodu metody z serwisu
  powieksz(){
    this.licznik = this.serwis.zwieksz()
  }

}
