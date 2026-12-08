import { Component } from '@angular/core';
import { FilterUtility } from '../../shared/filter-utility/filter-utility';

@Component({
  imports: [FilterUtility],
  selector: 'app-applications',
  styleUrl: './applications.css',
  templateUrl: './applications.html',
})
export class Applications {}
