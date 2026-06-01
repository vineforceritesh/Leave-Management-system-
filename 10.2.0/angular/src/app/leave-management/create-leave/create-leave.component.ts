import {
  Component,
  Injector,
  EventEmitter,
  Output
} from '@angular/core';

import { BsModalRef } from 'ngx-bootstrap/modal';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppComponentBase } from '../../../shared/app-component-base';

import {
  CreateLeaveRequestDto,
  LeaveServiceProxy
} from '../../../shared/service-proxies/service-proxies';

import * as moment from 'moment';

import { AbpModalHeaderComponent } from '../../../shared/components/modal/abp-modal-header.component';
import { AbpModalFooterComponent } from '../../../shared/components/modal/abp-modal-footer.component';

@Component({
  selector: 'app-create-leave',
  
  imports: [
    CommonModule,
    FormsModule,
    AbpModalHeaderComponent,
    AbpModalFooterComponent
  ],
  templateUrl: './create-leave.component.html'
})
export class CreateLeaveComponent extends AppComponentBase {

  saving = false;

  leave = new CreateLeaveRequestDto();

  @Output() onSave = new EventEmitter<any>();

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

  save(): void {

    this.saving = true;

    this._leaveService
      .create(this.leave)
      .subscribe(() => {

        this.notify.success('Saved Successfully');

        this.bsModalRef.hide();

        this.onSave.emit();

      });
  }
}