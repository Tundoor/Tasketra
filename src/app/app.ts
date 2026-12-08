import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './shared/navbar/navbar';
import { FilterUtility } from './shared/filter-utility/filter-utility';

@Component({
  imports: [RouterOutlet, Navbar, FilterUtility],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('tasketra');
}
