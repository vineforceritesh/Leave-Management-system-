import {
  Component,
  Injector,
  OnInit,
  Output,
  EventEmitter
} from '@angular/core';

import { BsModalRef } from 'ngx-bootstrap/modal';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppComponentBase } from '../../../shared/app-component-base';

import {
  LeaveRequestDto,
  LeaveServiceProxy,
  UpdateLeaveRequestDto
} from '../../../shared/service-proxies/service-proxies';

import { AbpModalHeaderComponent } from '../../../shared/components/modal/abp-modal-header.component';
import { AbpModalFooterComponent } from '../../../shared/components/modal/abp-modal-footer.component';

@Component({
  selector: 'app-edit-leave',
  
  imports: [
    CommonModule,
    FormsModule,
    AbpModalHeaderComponent,
    AbpModalFooterComponent
  ],
  templateUrl: './edit-leave.component.html'
})
export class EditLeaveComponent
extends AppComponentBase
implements OnInit {

  id!: number;

  @Output() onSave = new EventEmitter<any>();

  leave = new LeaveRequestDto();

  leaveTypes = [
    'Annual Leave',
    'Sick Leave',
    'Casual Leave'
  ];

  constructor(
    injector: Injector,
    private _leaveService: LeaveServiceProxy,
    public bsModalRef: BsModalRef
  ) {
    super(injector);
  }

  ngOnInit(): void {

    this._leaveService
      .get(this.id)
      .subscribe(result => {

        this.leave = result;

      });
  }

  save(): void {

    const dto = new UpdateLeaveRequestDto();

    dto.employeeName = this.leave.employeeName!;
    dto.leaveType = this.leave.leaveType!;
    dto.startDate = this.leave.startDate;
    dto.endDate = this.leave.endDate;
    dto.reason = this.leave.reason;

    this._leaveService
      .update(this.id, dto)
      .subscribe(() => {

        this.notify.success('Updated');

        this.bsModalRef.hide();

        this.onSave.emit();

      });
  }
}