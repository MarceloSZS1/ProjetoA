import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';      // 1. Importe o IonicModule
import { RouterModule } from '@angular/router';    // 2. Importe o RouterModule

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss'],
  standalone: true,
  // 3. Adicione a propriedade 'imports' com os módulos necessários
  imports: [IonicModule, CommonModule, RouterModule],
})
export class TabsPage {

  constructor() { }

}