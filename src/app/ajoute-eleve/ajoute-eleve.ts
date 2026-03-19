import { Component } from '@angular/core';
import { EleveService } from '../eleveService';
import { NgForm, FormsModule} from '@angular/forms';

@Component({
  selector: 'app-ajoute-eleve',
  imports: [FormsModule],
  templateUrl: './ajoute-eleve.html',
  styleUrl: './ajoute-eleve.css',
})
export class AjouteEleve {
  constructor(private eleveService:EleveService){}
  onSubmit(form:NgForm){
    console.log(typeof form.value.age)
    this.eleveService.addStudent(form.value);
    form.reset();
  }
}
