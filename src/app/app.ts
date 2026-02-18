import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('krisean_portfolio');
}

/*  export class AppComponent {
  projects = [
    { label: 'Project One' },
    { label: 'Project Two' },
    { label: 'Project Three' },
  ]; */