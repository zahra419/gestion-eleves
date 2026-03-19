import { Component, OnInit } from '@angular/core';
import { Eleve } from '../eleve/eleve';
import { EleveService } from '../eleveService';

@Component({
  selector: 'app-eleves',
  imports: [Eleve],
  templateUrl: './eleves.html',
  styleUrl: './eleves.css',
})
export class Eleves implements OnInit{
  eleves:any
  constructor(private eleveService:EleveService){}
  ngOnInit(): void {
    this.eleves=this.eleveService.getStudents();
  }

}
