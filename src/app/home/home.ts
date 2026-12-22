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
      @for (hl of housingLocationList; track $index) {
        <app-housing-location [housingLocation] = "hl" />
      }

    </section>
  `,
})
export class Home {
  readonly baseURL = 'https://angular.dev/assets/images/tutorials/common';
  housingLocationList: HousingLocationInfo[] = [
    {
      id: 9999,
      name: "34 Dove Road",
      city: "St Manns",
      state: "Lanarkshire",
      photo: `${this.baseURL}/example-house.jpg`,
      availableUnits: 1,
      wifi: true,
      laundry: true,
    },
    {
      id: 0,
      name: 'Acme Fresh Start Housing',
      city: 'Chicago',
      state: 'IL',
      photo: `${this.baseURL}/bernard-hermant-CLKGGwIBTaY-unsplash.jpg`,
      availableUnits: 4,
      wifi: true,
      laundry: true,
    },
    {
      id: 1,
      name: 'A113 Transitional Housing',
      city: 'Santa Monica',
      state: 'CA',
      photo: `${this.baseURL}/brandon-griggs-wR11KBaB86U-unsplash.jpg`,
      availableUnits: 0,
      wifi: false,
      laundry: true,
    },
  ]
}
