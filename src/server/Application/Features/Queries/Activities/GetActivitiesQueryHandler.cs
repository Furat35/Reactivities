using Domain.Models;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Persistence.Context;

namespace Application.Features.Queries.Activities
{
    public class GetActivitiesQueryHandler(AppDbContext context) : IRequestHandler<GetActivitiesQuery, List<Activity>>
    {
        public async Task<List<Activity>> Handle(GetActivitiesQuery request, CancellationToken cancellationToken)
        {
            return await context.Activities.ToListAsync();
        }
    }

    public class GetActivitiesQuery : IRequest<List<Activity>>
    {
    }
}
