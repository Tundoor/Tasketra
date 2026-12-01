import { Component } from '@angular/core';
import { Navbar } from '../../shared/navbar/navbar';

@Component({
  imports: [Navbar],
  selector: 'app-homepage',
  styleUrl: './homepage.css',
  templateUrl: './homepage.html',
})
export class Homepage {}
