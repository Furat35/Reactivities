using Application.Features.Commands.Activities;
using Application.Features.Queries.Activities;
using Domain.Models;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers
{
    public class ActivitiesController : BaseApiController
    {
        [HttpGet]
        public async Task<ActionResult<List<Activity>>> GetAll()
        {
            return await Mediator.Send(new GetActivitiesQuery());
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<List<Activity>>> GetById([FromRoute] GetActivityByIdQuery query)
        {
            var activity = await Mediator.Send(query);
            return Ok(activity);
        }

        [HttpPost]
        public async Task<ActionResult<string>> Create([FromBody] CreateActivityCommand command)
        {
            return await Mediator.Send(command);
        }

        [HttpPut]
        public async Task<ActionResult<bool>> Edit([FromBody] EditActivityCommand command)
        {
            return await Mediator.Send(command);
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> Delete([FromRoute] DeleteActivityCommand command)
        {
            await Mediator.Send(command);
            return NoContent();
        }
    }
}
