import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; // 1. Importe o RouterModule

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [RouterModule], // 2. Adicione aqui!
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu {}