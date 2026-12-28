import { Component, OnInit } from '@angular/core';
import { OrganizerService } from '../../services/organizer-service';
import { Organizer } from '../../model/organizer';

@Component({
  selector: 'app-organizers',
  imports: [],
  standalone: true,
  templateUrl: './organizers.html',
  styleUrl: './organizers.css',
})
export class Organizers implements OnInit {

  listOrganizers: Organizer[] = [];

  constructor(private organizerService: OrganizerService) {}

  ngOnInit(): void {
    this.organizerService.getAll().subscribe({
      next: (data: Organizer[]) => {
        this.listOrganizers = data;
      },
      error: (error) => {
        console.error('Error fetching organizers:', error);
      }
    });
  }
delete(organizer: Organizer) {
  this.organizerService.deleteOrganizer(organizer.id).subscribe(
    ()=>{
      this.listOrganizers.splice(this.listOrganizers.indexOf(organizer), 1);
    }
  );
}
}
