import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { EleveService } from '../eleveService';

@Component({
  selector: 'app-detail-eleve',
  imports: [],
  templateUrl: './detail-eleve.html',
  styleUrl: './detail-eleve.css',
})
export class DetailEleve implements OnInit{
  id:any;
  eleve:any
  constructor(private route:ActivatedRoute,private eleveService:EleveService){}
  ngOnInit(): void {
    this.id=this.route.snapshot.paramMap.get('id');
    this.eleve=this.eleveService.getStudentById(this.id);
  }
}
