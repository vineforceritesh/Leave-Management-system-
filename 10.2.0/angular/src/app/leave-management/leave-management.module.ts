import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { SharedModule } from '../../shared/shared.module';



import { CreateLeaveComponent } from './create-leave/create-leave.component';
import { EditLeaveComponent } from './edit-leave/edit-leave.component';
import { LeaveRoutingModule } from './leave-management-routing.module';
import { LeaveComponent } from './leave-management.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    SharedModule,
    LeaveRoutingModule,

    // Standalone Components
    LeaveComponent,
    CreateLeaveComponent,
    EditLeaveComponent
  ]
})
export class LeaveModule { }