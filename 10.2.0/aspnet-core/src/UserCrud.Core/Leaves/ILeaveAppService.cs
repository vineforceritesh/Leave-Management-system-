using Abp.Application.Services;

using Abp.Application.Services.Dto;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using UserCrud.Leaves.Dto;

namespace UserCrud.Leaves
{
    public interface ILeaveAppService : IApplicationService
    {
        Task<ListResultDto<LeaveRequestDto>> GetAll();

        Task<LeaveRequestDto> Get(int id);

        Task Create(CreateLeaveRequestDto input);

        Task Update(int id, UpdateLeaveRequestDto input);

        Task Delete(int id);

        Task UpdateStatus(int id, UpdateStatusDto input);
    }
}
