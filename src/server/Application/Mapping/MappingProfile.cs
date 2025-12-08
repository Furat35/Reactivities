using Application.Features.Commands.Activities;
using AutoMapper;
using Domain.Models;

namespace Application.Mapping
{
    public class MappingProfile : Profile
    {
        public MappingProfile()
        {
            CreateMap<Activity, Activity>();
            CreateMap<CreateActivityCommand, Activity>();
            CreateMap<EditActivityCommand, Activity>();
        }
    }
}
