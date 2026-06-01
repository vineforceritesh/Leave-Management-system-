using AutoMapper;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using UserCrud.Leaves.Dto;

namespace UserCrud.Leaves
{
    public class LeaveMapProfile : Profile
    {
        public LeaveMapProfile()
        {
            CreateMap<LeaveRequest, LeaveRequestDto>()
                .ForMember(
                    dest => dest.TotalDays,
                    opt => opt.MapFrom(
                        src => (src.EndDate - src.StartDate).Days + 1
                    ));

            CreateMap<CreateLeaveRequestDto, LeaveRequest>();

            CreateMap<UpdateLeaveRequestDto, LeaveRequest>();
        }
    }
}
