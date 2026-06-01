import {
  Component,
  Injector,
  ChangeDetectorRef,
  OnInit
} from '@angular/core';

import { BsModalService } from 'ngx-bootstrap/modal';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { LazyLoadEvent } from 'primeng/api';

import { LocalizePipe } from '../../shared/pipes/localize.pipe';
import { AppComponentBase } from '../../shared/app-component-base';

import {
  LeaveRequestDto,
  LeaveServiceProxy
} from '../../shared/service-proxies/service-proxies';

import { CreateLeaveComponent } from './create-leave/create-leave.component';
import { EditLeaveComponent } from './edit-leave/edit-leave.component';

@Component({
  selector: 'app-leave',
  templateUrl: './leave-management.component.html',
  styleUrls: ['./leave-management.component.less'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    LocalizePipe
  ]
})
export class LeaveComponent
  extends AppComponentBase
  implements OnInit {

  leaves: LeaveRequestDto[] = [];

  keyword = '';

  constructor(
    injector: Injector,
    private _leaveService: LeaveServiceProxy,
    private _modalService: BsModalService,
    private cd: ChangeDetectorRef
  ) {
    super(injector);
  }

  ngOnInit(): void {
    this.getAllLeaves();
  }

  list(event?: LazyLoadEvent): void {
    this.getAllLeaves();
  }

  getAllLeaves(): void {

    this._leaveService
      .getAll()
      .subscribe(result => {

        this.leaves = result.items || [];

        this.cd.detectChanges();

      });
  }

  createLeave(): void {

    const modalRef = this._modalService.show(
      CreateLeaveComponent,
      {
        class: 'modal-lg'
      }
    );

    modalRef.content?.onSave.subscribe(() => {

      this.getAllLeaves();

    });
  }

  editLeave(leave: LeaveRequestDto): void {

    if (leave.status !== 'Pending') {

      abp.notify.warn(
        'Only Pending requests can be edited'
      );

      return;
    }

    const modalRef = this._modalService.show(
      EditLeaveComponent,
      {
        class: 'modal-lg',
        initialState: {
          id: leave.id
        }
      }
    );

    modalRef.content?.onSave.subscribe(() => {

      this.getAllLeaves();

    });
  }

  delete(leave: LeaveRequestDto): void {

    abp.message.confirm(
      'Delete Leave Request?',
      '',
      (result: boolean) => {

        if (result) {

          this._leaveService
            .delete(leave.id)
            .subscribe(() => {

              abp.notify.success(
                'Deleted Successfully'
              );

              this.getAllLeaves();

            });
        }
      }
    );
  }

  approve(leave: LeaveRequestDto): void {

    this._leaveService
      .updateStatus(
        leave.id,
        {
          status: 'Approved'
        } as any
      )
      .subscribe(() => {

        abp.notify.success(
          'Leave Approved'
        );

        this.getAllLeaves();

      });
  }

  reject(leave: LeaveRequestDto): void {

    this._leaveService
      .updateStatus(
        leave.id,
        {
          status: 'Rejected'
        } as any
      )
      .subscribe(() => {

        abp.notify.success(
          'Leave Rejected'
        );

        this.getAllLeaves();

      });
  }
}