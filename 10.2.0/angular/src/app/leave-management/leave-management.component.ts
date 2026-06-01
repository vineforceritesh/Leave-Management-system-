
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';


import {
  LeaveServiceProxy,
  CreateLeaveRequestDto,
  UpdateLeaveRequestDto,
  UpdateStatusDto
} from '../../shared/service-proxies/service-proxies';
import moment from 'moment';

@Component({
  selector: 'app-leave-management',
  templateUrl: './leave-management.component.html'
})
export class LeaveManagementComponent implements OnInit {

  leaves: any[] = [];
form: any;

  editingId: number | null = null;

 constructor(
  private fb: FormBuilder,
  private leaveService: LeaveServiceProxy
) {
  this.form = this.fb.group({
    employeeName: ['', Validators.required],
    leaveType: ['', Validators.required],
    startDate: ['', Validators.required],
    endDate: ['', Validators.required],
    reason: ['']
  });
}

 ngOnInit(): void {

  this.form = this.fb.group({
    employeeName: ['', Validators.required],
    leaveType: ['', Validators.required],
    startDate: ['', Validators.required],
    endDate: ['', Validators.required],
    reason: ['']
  });

  this.getAll();
}

  getAll(): void {

    this.leaveService
      .getAll()
      .subscribe(result => {

        this.leaves = result.items || [];

      });
  }

  save(): void {

    if (this.form.invalid) {
      return;
    }

    if (this.editingId) {

      const dto = new UpdateLeaveRequestDto();

      dto.employeeName = this.form.value.employeeName!;
      dto.leaveType = this.form.value.leaveType!;
      dto.startDate = moment(this.form.value.startDate);
      dto.endDate = moment(this.form.value.endDate);
      dto.reason = this.form.value.reason ?? '';

      this.leaveService
        .update(this.editingId, dto)
        .subscribe(() => {

          abp.notify.success('Leave Updated Successfully');

          this.cancelEdit();

          this.getAll();

        });

    } else {

      const dto = new CreateLeaveRequestDto();

      dto.employeeName = this.form.value.employeeName!;
      dto.leaveType = this.form.value.leaveType!;
      dto.startDate = moment(this.form.value.startDate);
      dto.endDate = moment(this.form.value.endDate);
      dto.reason = this.form.value.reason ?? '';

      this.leaveService
        .create(dto)
        .subscribe(() => {

          abp.notify.success('Leave Request Created');

          this.form.reset();

          this.getAll();

        });
    }
  }

  edit(item: any): void {

    if (item.status !== 'Pending') {
      return;
    }

    this.editingId = item.id;

    this.form.patchValue({

      employeeName: item.employeeName,

      leaveType: item.leaveType,

      startDate: item.startDate
        ? moment(item.startDate).format('YYYY-MM-DD')
        : '',

      endDate: item.endDate
        ? moment(item.endDate).format('YYYY-MM-DD')
        : '',

      reason: item.reason
    });
  }

  cancelEdit(): void {

    this.editingId = null;

    this.form.reset();
  }

  delete(id: number): void {

    if (!confirm('Delete this request?')) {
      return;
    }

    this.leaveService
      .delete(id)
      .subscribe(() => {

        abp.notify.success('Deleted Successfully');

        this.getAll();

      });
  }

  approve(id: number): void {

    const dto = new UpdateStatusDto();

    dto.status = 'Approved';

    this.leaveService
      .updateStatus(id, dto)
      .subscribe(() => {

        abp.notify.success('Leave Approved');

        this.getAll();

      });
  }

  reject(id: number): void {

    const dto = new UpdateStatusDto();

    dto.status = 'Rejected';

    this.leaveService
      .updateStatus(id, dto)
      .subscribe(() => {

        abp.notify.success('Leave Rejected');

        this.getAll();

      });
  }

  getBadgeClass(status: string): string {

    switch (status) {

      case 'Approved':
        return 'bg-success';

      case 'Rejected':
        return 'bg-danger';

      default:
        return 'bg-warning';
    }
  }
}
