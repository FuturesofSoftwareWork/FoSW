When AI becomes the new normal in a software company, delivery times shrink and sales can take on more work. At the same time, dependencies emerge that are considerably harder to break free from than switching a traditional cloud provider.

When AI adoption succeeds in a software company, the team gets more done, and AI-accelerated performance quickly becomes the operational baseline. Customer promises and schedules are calibrated to this new pace.

Then the price of a core AI service rises, the underlying model changes, or availability degrades. The company faces a new kind of question: can it still fulfill its customer promises, and what would switching to another service actually require? A successful leap in productivity has left the company vulnerable.

This exact tension between productivity and dependency was unpacked in Software Finland's Productivity Leap or Technology Dependency (Tuottavuusloikka vai teknologiariippuvuus) workshop. In discussions facilitated by VTT Technical Research Centre of Finland and the University of Helsinki, leaders from 20 Finnish software companies explored how AI changes the organization of work and what kinds of dependencies companies should consciously accept.

## Three forms of dependency

Software companies have always depended on cloud services, libraries, vendors, and key personnel. What is different this time? AI deepens these dependencies and changes what it takes to break away. The shift is visible across three levels:

### 1. Service dependency extends directly into expert capacity

Availability, pricing, and terms of service are familiar concerns from cloud computing. With AI, what the underlying model is capable of at any given moment is equally critical. A replacement model might be available on the market, but its performance and reasoning capabilities may not suffice to maintain the same division of labor and customer promises. Switching services can therefore directly cut into a company's delivery capacity.

### 2. Workflow dependency ties processes to a specific tool

Switching services may require rebuilding the work process from scratch. An AI-assisted workflow can be built on agent instructions, project-specific background context, and the division of labor between humans and agents. Part of the working practice remains embedded in chat histories or as the tacit experience of individual users. Simply migrating source code and files is no longer enough. In a new environment, the company must test whether agent instructions still work and whether staff can evaluate the outputs just as reliably.

### 3. Skill and comprehension dependency challenges the ability to evaluate

As an increasing share of exploratory work and code implementation shifts to the machine, responsibility for the final outcome still rests with the human. If hands-on routine work decreases, how do companies ensure that developers retain deep comprehension—and how do junior experts acquire it in the first place? Fluent prompting of an AI tool does not guarantee the ability to solve a complex architectural problem or debug a difficult error when the AI falls short.

Of course, AI does not merely increase dependencies; it can also reduce them. Workshop participants highlighted its potential to ease migration from one software system to another, thereby dismantling legacy vendor lock-ins. Even if dependency on an AI service grows, a company's room to maneuver may simultaneously expand elsewhere.

## Room to maneuver comes at a price

Avoiding all dependencies makes little business sense. Management's task is to decide where preserving alternatives is genuinely valuable for the business.

Keeping options open costs money. Maintaining a parallel environment, building portability, and training staff divert resources from other development. Furthermore, committing to a single service and fully exploiting its specialized features can yield a competitive advantage that a generic, fully portable solution cannot match.

In a short-lived experiment, building on a single service is often justified. Conversely, in a business-critical workflow tied to customer promises, a tested fallback option safeguards delivery capacity and strengthens negotiating leverage toward the vendor. Preparedness is an investment whose return must be calculated just like any other.

However, a technical fallback system is worthless if staff do not know how to use it or evaluate its outputs. Maintaining operational capability requires both skill and cognitive stamina—and sometimes that means consciously slowing down.

For instance, Charity Majors, CTO of the software company Honeycomb, has shared how her company experimented with "AI-free Wednesdays" to combat AI fatigue and restore developers' sense of control over their work. At the same time, such a pause acts as a fitness test: it forces teams to practice independent problem-solving and reveals where their own comprehension has begun to erode.

Time set aside for learning and recovery shows up on the calendar immediately as lost billable or productive hours, whereas the bill for cognitive overload and comprehension deficits only comes due after a delay.

## Preparedness is also based on assumptions—test them with a "fire drill"

When management decides to invest in technical alternatives or internal skills, the decision always rests on assumptions about the future. Therefore, preparedness solutions must also be evaluated against multiple potential trajectories.

AI operating costs are a prime example. A company might decide to build its own AI environment to reduce service dependency and expensive API fees. However, if competition among language models drives the cost of inference sufficient for standard software development down to a fraction of current levels, a heavy investment made for cost-saving reasons loses its value. Conversely, if running models remains expensive or the company's usage explodes, an in-house environment proves invaluable. Neither trajectory is certain, so the assumptions underlying the decision must be explicitly documented.

Uncertainty can be managed by proceeding in stages. Before making heavy investments, a company can run small experiments with alternative models and ensure that project knowledge and architectural documentation are maintained in a portable format.

Still, business continuity for critical operations cannot be left to guesswork. A concrete method for testing vulnerability emerged in the workshop: a dependency fire drill. In practice, a critical workflow is deliberately moved for a day or two to an entirely different AI environment—or executed completely without AI. The drill ruthlessly reveals how quickly work can resume, what level of slowdown is acceptable, and whether the company truly has a viable alternative when the terms of a core service change.
