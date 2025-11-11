import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LocationService } from './location.service';
import { WeatherApiService } from './weather-api.service';
import { WeatherPageComponent } from './weather-page/weather-page.component';

@Component({
  selector: 'app-root',
  imports: [ WeatherPageComponent],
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
    console.log("%%%%%%%%%%%%%%%%%5")
    this.loading = true;
    this.error = null;

    try {
      const position = await this.locationService.getCurrentPosition();
      console.log("POSITION",position)
      const { latitude, longitude } = position.coords;
 
      this.weatherService.getWeather(latitude, longitude).subscribe(
        data => {
          this.weather = data;
        },
        error => {
          this.error = 'Failed to load weather data';
          console.log(error);
        }
      );
      console.log("WEATHER",this.weather);
    } catch (err: any) {
      this.error = err.message || 'Failed to load weather';
      console.log(err);
    } finally {
      this.loading = false;
    }
  }
}
