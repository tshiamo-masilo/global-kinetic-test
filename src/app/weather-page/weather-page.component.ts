import { Component, EventEmitter, Input, Output } from '@angular/core';
import {CommonModule, DecimalPipe} from '@angular/common';

@Component({
  selector: 'app-weather-page',
  imports: [DecimalPipe,CommonModule],
  templateUrl: './weather-page.component.html',
  styleUrl: './weather-page.component.css'
})
export class WeatherPageComponent {

  @Input() weather!: any;
  @Input() loading = false;
  @Input() error: string | null = null;
  @Output() refresh = new EventEmitter<void>();

  get iconUrl(): string {
    if (!this.weather?.weather?.[0]?.icon) return '';
    return `https://openweathermap.org/img/wn/${this.weather.weather[0].icon}@2x.png`;
  }
}
