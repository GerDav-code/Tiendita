// products.ts

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Nabvar } from '../../nabvar/nabvar';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [RouterLink, Nabvar],
  templateUrl: './products.html',
  styleUrl: './products.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Products {

  constructor() {
    console.log('Products Dashboard');
  }

}
