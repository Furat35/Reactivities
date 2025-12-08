using MediatR;
using Persistence.Context;

namespace Application.Features.Commands.Activities
{
    public class DeleteActivityCommandHandler(AppDbContext context) : IRequestHandler<DeleteActivityCommand, Unit>
    {
        public async Task<Unit> Handle(DeleteActivityCommand request, CancellationToken cancellationToken)
        {
            var activity = await context.Activities.FindAsync(request.Id, cancellationToken);
            if (activity is null) throw new Exception("Activity not found!");

            context.Remove(activity);
            await context.SaveChangesAsync(cancellationToken);

            return Unit.Value;
        }
    }

    public class DeleteActivityCommand : IRequest<Unit>
    {
        public string Id { get; set; }
    }
}
