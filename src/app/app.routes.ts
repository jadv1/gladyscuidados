import { Routes } from '@angular/router';
import { TabGroupBasic } from './tab-group-basic/tab-group-basic';
import { Calendar } from './calendar/calendar';
import { TableFiltering } from './table-filtering/table-filtering';
import { Desayuno } from './desayuno/desayuno';

export const routes: Routes = [
    {path:'', component: TabGroupBasic},
    {path: 'desay', component: Desayuno},
    {path: 'calen', component: Calendar},
    {path: 'filter', component: TableFiltering},
];
