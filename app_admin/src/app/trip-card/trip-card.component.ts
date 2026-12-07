import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Trip } from '../models/trip';
import { TripDataService } from '../services/trip-data.service';
import { AuthenticationService } from '../services/authentication.service';

@Component({
  selector: 'app-trip-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trip-card.component.html',
  styleUrl: './trip-card.component.css'
})
export class TripCardComponent implements OnInit {

  // the trip data is passed in from the trip-listing component
  @Input('trip') trip: any;

  constructor(
    private router: Router,
    private tripDataService: TripDataService,
    private authenticationService: AuthenticationService
  ) {}

  ngOnInit(): void {

  }

  // saves the trip code in local storage, then goes to the edit page
  public editTrip(trip: Trip) {
    localStorage.removeItem('tripCode');
    localStorage.setItem('tripCode', trip.code);
    this.router.navigate(['edit-trip']);
  }

  // asks first, then deletes the trip through the api and reloads the list
  public deleteTrip(trip: Trip) {
    if (confirm('Delete ' + trip.name + '?')) {
      this.tripDataService.deleteTrip(trip.code)
      .subscribe({
        next: (value: any) => {
          console.log(value);
          window.location.reload();
        },
        error: (error: any) => {
          console.log('Error: ' + error);
        }
      })
    }
  }

  // lets the html know if the buttons should show
  public isLoggedIn()
  {
    return this.authenticationService.isLoggedIn();
  }
}
