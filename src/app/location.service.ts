import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LocationService {

  constructor() { }
}
navigator.geolocation.getCurrentPosition(
  (position: GeolocationPosition) => {
    // Success callback: location data is available
    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;
    console.log(`Latitude: ${latitude}, Longitude: ${longitude}`);
    // You can then use these coordinates in your Angular component
  },
  (error: GeolocationPositionError) => {
    // Error callback: handle potential errors like permission denied
    console.error(`Error getting location: ${error.message}`);
  },
  {
    enableHighAccuracy: true, // Request more accurate location
    timeout: 5000,          // Maximum time (ms) to wait for a position
    maximumAge: 0           // Don't use a cached position
  }
);
