import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LocationService } from './location.service';
import { WeatherApiService } from './weather-api.service';
import { WeatherPageComponent } from './weather-page/weather-page.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, WeatherPageComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'global-kinetic-test';

  weather: any | null = null;
  loading = true;
  error: string | null = null;

  constructor(
    private locationService: LocationService,
    private weatherService: WeatherApiService
  ) {}

  ngOnInit() {
    this.loadWeather();
  }

  async loadWeather() {
    this.loading = true;
    this.error = null;

    try {
      const position = await this.locationService.getCurrentPosition();
      const { latitude, longitude } = position.coords;

      this.weather = await this.weatherService.getWeather(latitude, longitude);
    } catch (err: any) {
      this.error = err.message || 'Failed to load weather';
    } finally {
      this.loading = false;
    }
  }
}
