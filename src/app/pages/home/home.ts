import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule, UpperCasePipe } from '@angular/common';
import { Conference } from '../../model/conference';
import { ConferenceService } from '../../services/conference-service';

@Component({
  selector: 'app-home',
  imports: [FormsModule, UpperCasePipe,CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  list: Conference[] = [];
searchTitle: string = '';

  constructor(private conferenceService: ConferenceService) {}

  ngOnInit() {
    this.list = this.conferenceService.list;
    //connexion with the backendSide
    
  }

  

  participate(conf: Conference) {
    conf.nbrReservation++;
  }
}