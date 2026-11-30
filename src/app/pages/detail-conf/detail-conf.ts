
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { Conference } from '../../model/conference';
import { ConferenceService } from '../../services/conference-service';

@Component({
  selector: 'app-detail-conf',
  imports: [CommonModule, RouterLink],
  templateUrl: './detail-conf.html',
  styleUrl: './detail-conf.css',
})
export class DetailConf implements OnInit {

  conference: Conference | undefined;

  constructor(
    private conferenceService: ConferenceService,
    private currentRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {

    const id = Number(this.currentRoute.snapshot.params['id']);

    console.log('ID :', id);

    this.conference = this.conferenceService.list.find(
      conf => conf.id === id
    );

    console.log('Conférence trouvée :', this.conference);
  }
}
