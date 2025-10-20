import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-macchina',
  templateUrl: './macchina.html', 
  styleUrls: ['./macchina.css']   
})
export class Macchina {
  @Input() macchina: string = '';  

  constructor() { }
}
