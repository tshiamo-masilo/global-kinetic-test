import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LocationService {

  getCurrentPosition(): Promise<GeolocationPosition> {
    return new Promise((resolve, reject) => {
      console.log(resolve);
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported by your browser'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => resolve(position), 
        (error) => {
          let message = 'Unable to retrieve your location';
          switch (error.code) {
            case error.PERMISSION_DENIED:
              message = 'Location access denied by user';
              break;
            case error.POSITION_UNAVAILABLE:
              message = 'Location information is unavailable';
              break;
            case error.TIMEOUT:
              message = 'Location request timed out';
              break;
          }
          reject(new Error(message));
        },
        { timeout: 10000, enableHighAccuracy: true }
      );
    });
  }
}
// navigator.geolocation.getCurrentPosition(
//   (position: GeolocationPosition) => {
//     // Success callback: location data is available
//     const latitude = position.coords.latitude;
//     const longitude = position.coords.longitude;
//     console.log(`Latitude: ${latitude}, Longitude: ${longitude}`);
//     // You can then use these coordinates in your Angular component
//   },
//   (error: GeolocationPositionError) => {
//     // Error callback: handle potential errors like permission denied
//     console.error(`Error getting location: ${error.message}`);
//   },
//   {
//     enableHighAccuracy: true, // Request more accurate location
//     timeout: 5000,          // Maximum time (ms) to wait for a position
//     maximumAge: 0           // Don't use a cached position
//   }
// );
