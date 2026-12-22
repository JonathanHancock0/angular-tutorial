import { Component } from '@angular/core';
import { HousingLocation } from '../housing-location/housing-location';
import {HousingLocationInfo} from '../housing-location';

@Component({
  imports: [ HousingLocation ],
  selector: 'app-home',
  styleUrl: './home.css',
  template: `
    <section>
      <form>
        <input type="text" placeholder="Filter by city" />
        <button class="primary" type="button">Search</button>
      </form>
    </section>
    <section class="results">
      <app-housing-location [housingLocation] = "housingLocation" />
    </section>
  `,
})
export class Home {
  readonly baseURL = 'https://angular.dev/assets/images/tutorials/common';
  housingLocation: HousingLocationInfo = {
    id: 9999,
    name: "34 Dove Road",
    city: "St Manns",
    state: "Lanarkshire",
    photo: `${this.baseURL}/example-house.jpg`,
    availableUnits: 1,
    wifi: true,
    laundry: true,
  }
}
