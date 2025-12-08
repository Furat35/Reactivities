using Domain.Models;
using MediatR;
using Persistence.Context;

namespace Application.Features.Queries.Activities
{
    public class GetActivityByIdQueryHandler(AppDbContext context) : IRequestHandler<GetActivityByIdQuery, Activity>
    {
        public async Task<Activity> Handle(GetActivityByIdQuery request, CancellationToken cancellationToken)
        {
            var activity = await context.Activities.FindAsync(request.Id);
            if (activity is null) throw new Exception($"Activity with id: {request.Id} not found!");
            return activity;
        }
    }

    public class GetActivityByIdQuery : IRequest<Activity>
    {
        public string Id { get; set; }
    }
}
