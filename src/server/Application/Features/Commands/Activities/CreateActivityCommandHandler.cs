using AutoMapper;
using Domain.Models;
using MediatR;
using Persistence.Context;

namespace Application.Features.Commands.Activities
{
    public class CreateActivityCommandHandler(AppDbContext context, IMapper mapper) : IRequestHandler<CreateActivityCommand, string>
    {
        public async Task<string> Handle(CreateActivityCommand request, CancellationToken cancellationToken)
        {
            var entity = mapper.Map<Activity>(request);
            await context.Activities.AddAsync(entity, cancellationToken);
            var saveResult = await context.SaveChangesAsync(cancellationToken);
            if (saveResult == 0) throw new Exception("Activity couldn't be saved!");

            return entity.Id;
        }
    }

    public class CreateActivityCommand : IRequest<string>
    {
        public string Id { get; set; } = Guid.NewGuid().ToString();
        public required string Title { get; set; }
        public DateTime Date { get; set; }
        public required string Description { get; set; }
        public required string Category { get; set; }
        public bool IsCanceled { get; set; }
        // Location props
        public required string City { get; set; }
        public required string Venue { get; set; }
        public double Latitude { get; set; }
        public double Longitude { get; set; }
    }
}
