import { TestBed } from '@angular/core/testing';

import { WeatherApiService } from './weather-api.service';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { CommonModule } from '@angular/common';

describe('WeatherService', () => {
  let service: WeatherApiService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [WeatherApiService, CommonModule]
    });
    service = TestBed.inject(WeatherApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  it('should fetch weather', () => {
    const mockResponse = { main: { temp: 25 }, name: 'Test' } as any;

    service.getWeather(10, 20).subscribe(data => {
      expect(data.name).toBe('Test');
    });

    const req = httpMock.expectOne(r => r.url.includes('weather'));
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });
});
