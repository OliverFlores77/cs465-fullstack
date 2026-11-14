import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Trip } from '../models/trip';

@Injectable({
  providedIn: 'root'
})
export class TripDataService {

  constructor(private http: HttpClient) {}
  // the address of the trips api on the Express server
  url = 'http://localhost:3000/api/trips';

  // gets the list of all trips
  getTrips() : Observable<Trip[]> {
    // console.log('Inside TripDataService::getTrips');
    return this.http.get<Trip[]>(this.url);
  }

  // sends a new trip to the api
  addTrip(formData: Trip) : Observable<Trip> {
    // console.log('Inside TripDataService::addTrips');
    return this.http.post<Trip>(this.url, formData);
  }

  // gets one trip by its trip code
  getTrip(tripCode: string) : Observable<Trip[]> {
    // console.log('Inside TripDataService::getTrips');
    return this.http.get<Trip[]>(this.url + '/' + tripCode);
  }

  // updates one trip using the trip code from the form data
  updateTrip(formData: Trip) : Observable<Trip> {
    // console.log('Inside TripDataService::addTrips');
    return this.http.put<Trip>(this.url + '/' + formData.code, formData);
  }

  // deletes one trip using its trip code
  deleteTrip(tripCode: string) : Observable<Trip> {
    // console.log('Inside TripDataService::deleteTrip');
    return this.http.delete<Trip>(this.url + '/' + tripCode);
  }
}
