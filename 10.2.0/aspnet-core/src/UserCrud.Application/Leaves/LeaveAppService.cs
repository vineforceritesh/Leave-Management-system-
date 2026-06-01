using Abp.Application.Services.Dto;
using Abp.Domain.Repositories;
using Abp.UI;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using UserCrud.Leaves.Dto;

namespace UserCrud.Leaves
{
    public class LeaveAppService :
        UserCrudAppServiceBase,
        ILeaveAppService
    {
        private readonly IRepository<LeaveRequest, int> _repository;

        public LeaveAppService(
            IRepository<LeaveRequest, int> repository)
        {
            _repository = repository;
        }

        public Task<ListResultDto<LeaveRequestDto>> GetAll()
        {
            var data = _repository
                .GetAll()
                .ToList();

            var result = ObjectMapper.Map<List<LeaveRequestDto>>(data);

            return Task.FromResult(
                new ListResultDto<LeaveRequestDto>(result)
            );
        } 

        public async Task<LeaveRequestDto> Get(int id)
        {
            var leave = await _repository.GetAsync(id);

            return ObjectMapper.Map<LeaveRequestDto>(leave);
        }

        public async Task Create(CreateLeaveRequestDto input)
        {
            if (input.EndDate < input.StartDate)
                throw new UserFriendlyException(
                    "End Date cannot be earlier than Start Date");

            var leave = ObjectMapper.Map<LeaveRequest>(input);

            leave.Status = "Pending";

            await _repository.InsertAsync(leave);
        }

        public async Task Update(
      int id,
      UpdateLeaveRequestDto input)
        {
            if (input.EndDate < input.StartDate)
            {
                throw new UserFriendlyException(
                    "End Date cannot be earlier than Start Date");
            }

            var leave = await _repository.GetAsync(id);

            leave.EmployeeName = input.EmployeeName;
            leave.LeaveType = input.LeaveType;
            leave.StartDate = input.StartDate;
            leave.EndDate = input.EndDate;
            leave.Reason = input.Reason;
            leave.Status = input.Status;

            await _repository.UpdateAsync(leave);
        }

        public async Task Delete(int id)
        {
            await _repository.DeleteAsync(id);
        }

        public async Task UpdateStatus(
            int id,
            UpdateStatusDto input)
        {
            var leave = await _repository.GetAsync(id);

            leave.Status = input.Status;

            await _repository.UpdateAsync(leave);
        }
    }
}
