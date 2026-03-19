import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class EleveService {
  students = [
  { id: 1, nom: 'Dupont', prenom: 'Alice', age: 18, classe: 'Terminale A' },
  { id: 2, nom: 'Martin', prenom: 'Julien', age: 17, classe: 'Première B' },
  { id: 3, nom: 'Bernard', prenom: 'Claire', age: 18, classe: 'Terminale C' },
  { id: 4, nom: 'Petit', prenom: 'Lucas', age: 16, classe: 'Seconde A' },
  { id: 5, nom: 'Lefebvre', prenom: 'Emma', age: 17, classe: 'Première A' },
  { id: 6, nom: 'Moreau', prenom: 'Hugo', age: 18, classe: 'Terminale B' },
  { id: 7, nom: 'Dubois', prenom: 'Léa', age: 16, classe: 'Seconde B' },
  { id: 8, nom: 'Laurent', prenom: 'Gabriel', age: 17, classe: 'Première C' },
  { id: 9, nom: 'Simon', prenom: 'Chloé', age: 18, classe: 'Terminale A' },
  { id: 10, nom: 'Michel', prenom: 'Nathan', age: 16, classe: 'Seconde C' },
  { id: 11, nom: 'Garcia', prenom: 'Manon', age: 17, classe: 'Première B' },
  { id: 12, nom: 'Roux', prenom: 'Louis', age: 18, classe: 'Terminale C' },
  { id: 13, nom: 'Vincent', prenom: 'Camille', age: 16, classe: 'Seconde A' },
  { id: 14, nom: 'Fournier', prenom: 'Tom', age: 17, classe: 'Première A' },
  { id: 15, nom: 'Morel', prenom: 'Sarah', age: 18, classe: 'Terminale B' }
];

  getStudents(){
    return this.students ;
  }
  addStudent(value:any){
    const nextId=this.students[this.students.length-1].id+1;
    const student={id:nextId,nom:value.nom,prenom:value.prenom,age:value.age,classe:value.classe};
    this.students=[...this.students,student];
  }
  getStudentById(id:any){
    return this.students.find((item)=>item.id==id);
  }
}
