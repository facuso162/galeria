import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HomePage } from './galery/pages/home-page/home-page';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HomePage],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'galeria';
}
