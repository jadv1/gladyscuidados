import { Component } from '@angular/core';
import { MatTabGroup, MatTabsModule } from '@angular/material/tabs';
import { GeneralRules } from '../general-rules/general-rules';
import { Comida } from '../comida/comida';
import { Desayuno } from '../desayuno/desayuno';
import { AlmuerzoComida } from '../almuerzo-comida/almuerzo-comida';

@Component({
  imports: [MatTabGroup, MatTabsModule, GeneralRules, Comida, Desayuno, AlmuerzoComida],
  selector: 'app-tab-group-basic',
  styleUrl: './tab-group-basic.css',
  templateUrl: './tab-group-basic.html',
})
export class TabGroupBasic {

  labNormGe = 'NORMAs GENERALES'.toUpperCase();  
  labComida = 'COMIDA'.toUpperCase();  
  labAlmCom = 'ALMUERZO y COMIDA'.toUpperCase();
  labDesa = 'DESAYUNO'.toUpperCase();    
}
