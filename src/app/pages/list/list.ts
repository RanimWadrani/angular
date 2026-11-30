import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UpperCasePipe } from '@angular/common';
import { Conference } from '../../model/conference';
import { RouterLink } from '@angular/router';

import { ConferenceService } from '../../services/conference-service';

@Component({
  selector: 'app-list',
 imports: [FormsModule, UpperCasePipe, RouterLink],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List {
  list: Conference[] = [];

  constructor(private conferenceService: ConferenceService){}

  ngOnInit() {
    this.list = this.conferenceService.list;
    console.log(this.list);
      
  }

  searchTitle: string = '';

  participate(conf: Conference) {
    conf.nbrReservation++;
  }
}