using AutoMapper;
using MediatR;
using Persistence.Context;

namespace Application.Features.Commands.Activities
{
    public class EditActivityCommandHandler(AppDbContext context, IMapper mapper) : IRequestHandler<EditActivityCommand, bool>
    {
        public async Task<bool> Handle(EditActivityCommand request, CancellationToken cancellationToken)
        {
            var entity = await context.Activities.FindAsync(request.Id, cancellationToken);
            if (entity is null) throw new Exception("Activity could not be found!");
            mapper.Map(request, entity);
            var saveResult = await context.SaveChangesAsync(cancellationToken);
            if (saveResult == 0) throw new Exception("Activity couldn't be edited!");

            return saveResult > 0;
        }
    }

    public class EditActivityCommand : IRequest<bool>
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
