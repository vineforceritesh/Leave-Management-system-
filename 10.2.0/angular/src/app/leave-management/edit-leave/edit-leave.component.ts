import {
  Component,
  Injector,
  OnInit,
  EventEmitter,
  Output,
  ChangeDetectorRef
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
import { AbpValidationSummaryComponent } from '../../../shared/components/validation/abp-validation.summary.component';
import { AbpModalFooterComponent } from '../../../shared/components/modal/abp-modal-footer.component';
import { LocalizePipe } from '../../../shared/pipes/localize.pipe';

@Component({
  selector: 'app-edit-leave',
  templateUrl: './edit-leave.component.html',
  styleUrls: ['./edit-leave.component.css'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    AbpModalHeaderComponent,
    AbpValidationSummaryComponent,
    AbpModalFooterComponent,
    LocalizePipe
  ]
})
export class EditLeaveComponent
  extends AppComponentBase
  implements OnInit {

  @Output() onSave = new EventEmitter<any>();

  saving = false;

  id!: number;

  leave: LeaveRequestDto = new LeaveRequestDto();

  constructor(
    injector: Injector,
    private _leaveService: LeaveServiceProxy,
    public bsModalRef: BsModalRef,
    private cd: ChangeDetectorRef
  ) {
    super(injector);
  }

  ngOnInit(): void {

    this._leaveService.get(this.id).subscribe(result => {

      this.leave = result;

      this.cd.detectChanges();

    });
  }

 save(): void {

  if (!this.leave.employeeName?.trim()) {
    this.notify.warn('Employee Name is required');
    return;
  }

  if (
    this.leave.startDate &&
    this.leave.endDate &&
    this.leave.endDate.isBefore &&
    this.leave.endDate.isBefore(this.leave.startDate)
  ) {
    this.notify.error(
      'End Date cannot be earlier than Start Date'
    );
    return;
  }

  this.saving = true;

  const input = new UpdateLeaveRequestDto();

  input.employeeName = this.leave.employeeName;
  input.leaveType = this.leave.leaveType;
  input.startDate = this.leave.startDate;
  input.endDate = this.leave.endDate;
  input.reason = this.leave.reason;
  input.status = this.leave.status;

  console.log('Leave ID:', this.id);
  console.log('Update Input:', input);

  this._leaveService
    .update(this.id, input)
    .subscribe(
      () => {

        this.notify.info(
          this.l('SavedSuccessfully')
        );

        this.bsModalRef.hide();

        this.onSave.emit();

        this.saving = false;
      },
      (error) => {

        console.error('FULL ERROR:', error);

        this.notify.error(
          error?.error?.error?.message ||
          error?.error?.message ||
          'Something went wrong'
        );

        this.saving = false;

        this.cd.detectChanges();
      }
    );
}
}