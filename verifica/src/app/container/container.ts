import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-container',
  templateUrl: './container.html',  
  styleUrls: ['./container.css']   
})
export class Container implements OnInit {

  macchineDaCantiere: string[] = [
    'Escavatore',
    'Pala Meccanica',
    'Betoniera',
    'Carroponte',
    'Trivella',
    'Gru',
    'Rullo Compattatore',
    'Piattaforma aerea',
    'Muletto',
    'Carri Ponte'
  ];

  constructor() { }

  ngOnInit(): void { }
}

