import { Routes } from '@angular/router';
import { TabGroupBasic } from './tab-group-basic/tab-group-basic';
import { Calendar } from './calendar/calendar';
import { Desayuno } from './desayuno/desayuno';
import { AlmuerzoComida } from './almuerzo-comida/almuerzo-comida';

export const routes: Routes = [
    {path:'', component: TabGroupBasic},
    {path: 'desay', component: Desayuno},
    {path: 'calen', component: Calendar},
    {path: 'alcom', component: AlmuerzoComida},
];
