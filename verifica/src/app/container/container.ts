import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-container',
  templateUrl: './container.component.html',
  styleUrls: ['./container.component.css']
})
export class ContainerComponent implements OnInit {
  
  macchineDaCantiere: string[] = [
    'Pala Meccanica',
    'Escavatore',
    'Betoniera',
    'Carroponte',
    'Trivella',
    'Rullo Compattatore',
    'Piattaforma aerea',
    'Muletto',
    'Gru',
    'Carri Ponte'
  ];

  constructor() { }

  ngOnInit(): void {
  }

}
