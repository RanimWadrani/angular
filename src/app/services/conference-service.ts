import { Injectable } from '@angular/core';
import { Conference } from '../model/conference';

@Injectable({
  providedIn: 'root',
})
export class ConferenceService {
list : Conference[]=[


      {
        id: 1,
        title: 'Conference 1',
        description: 'Description for Conference 1',
        date: '2024-07-01',
        nbrMax: 5,
        nbrReservation: 1,
        picture: 'https://picsum.photos/400/250?1',
      },
      {
         id: 2,
        title: 'Conference 2',
        description: 'Description for Conference 2',
        date: '2024-08-15',
        nbrMax: 10,
        nbrReservation: 5,
        picture: 'https://picsum.photos/400/250?2',
      },
    ]
  }

  

  
  










