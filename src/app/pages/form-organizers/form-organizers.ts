import { Component } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ReactiveFormsModule, FormControl, Validators} from '@angular/forms';

@Component({
  selector: 'app-form-organizers',
  standalone: true,//permet imposrter tous 
  imports: [ReactiveFormsModule],
  templateUrl: './form-organizers.html',
  styleUrl: './form-organizers.css',
})
export class FormOrganizers {
  oform:FormGroup=new FormGroup({
    fname: new FormControl('test',[Validators.required,Validators.minLength(3)]),
    email: new FormControl(''),
    phone: new FormControl('')
  })
}
