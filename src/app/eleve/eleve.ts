import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-eleve',
  imports: [CommonModule],
  templateUrl: './eleve.html',
  styleUrl: './eleve.css',
})
export class Eleve {
  getStudents(): any {
    throw new Error('Method not implemented.');
  }
  constructor(private router:Router){}
  @Input() eleves:{
    id: number,
    nom:string,
    prenom: string,
    age:number,
    classe: string
  }[]=[]
  showDetail(id:number){
    this.router.navigate(['/eleves',id]);
  }

}
