A company can get more done with AI while becoming less able to change how it works. Keeping that freedom takes time and money, and may mean delivering less today.

When AI adoption succeeds in a software company, the team gets more done, and AI-accelerated performance quickly becomes the operational baseline. Customer promises and schedules are calibrated to this new pace.

Then the company has to work differently. A core AI service changes, an established workflow needs redesigning, or a difficult failure exposes gaps in the team's understanding. Can it adapt and still meet its commitments? Successful AI adoption may have increased what the company can deliver while narrowing how it can deliver it.

This tension between productivity and dependency was explored in Software Finland's Productivity Leap or Technology Dependency (Tuottavuusloikka vai teknologiariippuvuus) workshop. In discussions facilitated by VTT Technical Research Centre of Finland and the University of Helsinki, leaders from 20 Finnish software companies explored how AI changes the organization of work and what kinds of dependencies companies should consciously accept.

## Three forms of dependency

Software companies have always depended on cloud services, libraries, vendors, and key personnel. What is different this time? AI can extend dependency into how work is organized and evaluated. The shift is visible across three forms of dependency:

### 1. Service dependency: delivery capacity relies on an external model

Availability, pricing, and terms of service are familiar concerns from cloud computing. With AI, what the underlying model is capable of at any given moment is equally critical. A replacement model might be available, but its performance may not suffice to maintain the same division of labor and customer promises. Switching services can therefore directly cut into a company's delivery capacity.

### 2. Workflow dependency: switching tools means changing how work gets done

Switching services may require redesigning and revalidating parts of the workflow. An AI-assisted workflow can be built on agent instructions, project-specific context, and the division of labor between humans and agents. Part of the working practice remains embedded in chat histories or in the tacit knowledge of individual users. Simply migrating source code and files is no longer enough. In a new environment, the company must test whether agent instructions still work and whether staff can evaluate the outputs just as reliably.

### 3. Skills dependency: responsibility remains as hands-on work declines

As an increasing share of exploratory work and implementation shifts to AI, responsibility for the final outcome still rests with people. If hands-on work decreases, how do companies ensure that developers retain deep understanding—and how do junior developers acquire it in the first place? Fluent use of an AI tool does not guarantee the ability to solve a complex architectural problem or debug a difficult error when AI falls short.

AI can also reduce dependencies. Workshop participants highlighted its potential to ease migration from one software system to another, thereby dismantling legacy vendor lock-ins. Even if dependency on an AI service grows, a company's room to maneuver may simultaneously expand elsewhere.

## Room to maneuver comes at a price

Avoiding all dependencies makes little business sense. Management's task is to decide where preserving alternatives is valuable for the business.

Keeping options open costs money. Maintaining a parallel environment, building portability, and training staff divert resources from other development. Committing to a single service and fully exploiting its specialized features can yield advantages that a fully portable solution would struggle to match.

In a short-lived experiment, building on a single service is often justified. In a business-critical workflow tied to customer promises, a tested alternative can safeguard delivery capacity. It can also enable the adoption of a better solution or strengthen bargaining power with the vendor. Preparedness is an investment whose benefits and costs must be justified like those of any other.

A technical alternative has limited value if staff cannot use it or evaluate its outputs. Keeping options open therefore requires investment in people's understanding as well as in technology.

A randomized study by Anthropic researchers illustrates the learning risk. In an experiment involving 52 developers learning an unfamiliar Python library, those given AI assistance scored significantly lower on a subsequent AI-free test of conceptual understanding, code reading, and debugging. The researchers also identified interaction patterns associated with stronger learning: participants who sought explanations or asked conceptual questions showed better understanding than those who mainly delegated the work.

For management, the implication is that task completion alone does not demonstrate that expertise is developing. Companies need to make room for explanation, independent problem-solving, and learning, even when AI could produce an immediate answer.

Time set aside for learning and recovery shows up on the calendar immediately as lost billable or productive hours. The bill for cognitive overload and gaps in understanding comes due later. Management has to account for both, even when only one is visible in this quarter's figures.

## Preparedness depends on assumptions

Investments in technical alternatives and internal skills are based on assumptions about future needs. Those assumptions deserve scrutiny too: a preparedness solution can commit a company to a future that never materializes.

AI operating costs are a prime example. A company might build its own AI environment to reduce service dependency and API fees. If competition among model providers drives down the cost of inference needed for routine software development, the expected savings may shrink enough to undermine the investment case. If service prices rise sharply while usage explodes, the same investment could become essential to keeping the business profitable.

Neither trajectory is certain. The decision also depends on the total cost of operating an internal environment, including infrastructure and staff time. Management should make the underlying assumptions explicit and identify what would warrant revisiting them.

Uncertainty can be managed by proceeding in stages. Before making heavy investments, a company can run small experiments with alternative models and maintain project knowledge and architectural documentation in a portable format. These steps generate information about switching while preserving the ability to make larger commitments later.

Business continuity for critical operations still needs to be addressed in advance. A concrete method proposed in the workshop was a dependency "fire drill." One way to run such a drill would be to test a critical workflow in another AI environment—or establish which parts could be completed without AI.

The exercise would reveal how quickly work could resume and what a change of environment would require. Management could then judge whether the resulting slowdown was acceptable and whether the alternative was viable.

The results give management a basis for deciding which alternatives deserve continued investment and which dependencies the business can accept.
