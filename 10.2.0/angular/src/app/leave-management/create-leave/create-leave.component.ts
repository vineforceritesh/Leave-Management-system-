import {
  Component,
  Injector,
  ChangeDetectorRef,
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

import { AbpModalHeaderComponent } from '../../../shared/components/modal/abp-modal-header.component';

import { AbpValidationSummaryComponent } from '../../../shared/components/validation/abp-validation.summary.component';

import { AbpModalFooterComponent } from '../../../shared/components/modal/abp-modal-footer.component';

import { LocalizePipe } from '../../../shared/pipes/localize.pipe';

@Component({
  selector: 'app-create-leave',

  templateUrl: './create-leave.component.html',

  styleUrl: './create-leave.component.css',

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
export class CreateLeaveComponent extends AppComponentBase {

  saving = false;

  leave: CreateLeaveRequestDto = new CreateLeaveRequestDto();

  @Output() onSave = new EventEmitter<any>();

  constructor(
    injector: Injector,
    private _leaveService: LeaveServiceProxy,
    public bsModalRef: BsModalRef,
    private cd: ChangeDetectorRef
  ) {
    super(injector);
  }

  save(): void {

    // Required validation
    if (!this.leave.employeeName || this.leave.employeeName.trim() === '') {

      this.notify.warn('Employee Name is required');

      return;
    }

    // Date validation
    if (this.leave.endDate < this.leave.startDate) {

      this.notify.error(
        'End Date cannot be earlier than Start Date'
      );

      return;
    }

    this.saving = true;

    const input = new CreateLeaveRequestDto();

    input.init(this.leave);

    this._leaveService.create(input).subscribe(
      () => {

        this.notify.info(this.l('SavedSuccessfully'));

        this.bsModalRef.hide();

        this.onSave.emit();
      },
      (error) => {

        this.notify.error(
          error?.error?.error?.message ||
          'Something went wrong'
        );

        this.saving = false;

        this.cd.detectChanges();
      }
    );
  }
}