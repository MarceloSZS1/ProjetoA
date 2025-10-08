import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router'; // 1. Importe o RouterModule

@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.page.html',
  styleUrls: ['./cadastro.page.scss'],
  standalone: true,
  // 2. Adicione IonicModule e RouterModule aos imports
  imports: [IonicModule, CommonModule, FormsModule, RouterModule], 
})
export class CadastroPage {

  constructor() { }

}