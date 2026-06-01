import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';


import { CreateLeaveComponent } from './create-leave/create-leave.component';
import { EditLeaveComponent } from './edit-leave/edit-leave.component';
import { LeaveComponent } from './leave-management.component';

const routes: Routes = [
  {
    path: '',
    component: LeaveComponent,
    pathMatch: 'full'
  },
  {
    path: 'create',
    component: CreateLeaveComponent,
    pathMatch: 'full'
  },
  {
    path: 'edit/:id',
    component: EditLeaveComponent,
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LeaveRoutingModule {}