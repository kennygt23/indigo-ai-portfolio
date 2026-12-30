![Indigo AI Solutions · AI systems for sales and operations](visuals/cover.png)

# Selected work by Indigo AI Solutions

**Kenneth Thompson · Founder**

A caller asks for a Saturday appointment. The call ends, the CRM goes offline and a second copy of the call report arrives. When a salesperson opens the record, what should they see?

I build the handoffs behind that moment. The rep needs one accurate note, a clear request and someone responsible for following up. These examples show how I connect voice assistants, CRM records, automated tasks and reporting.

**[Try the six live demos](https://kennygt23.github.io/indigo-ai-portfolio/)** · [Review the code](examples.js) · [Read the tests](examples.test.js)

Select a project and try any of its three scenarios. For offline use, download [index.html](index.html) and open it in a browser. Everything runs locally with fictional inputs. The diagrams describe selected work at Indigo. The example code was written specifically for this portfolio.

## Find a project

| Business question | Selected work | Tools and focus |
| --- | --- | --- |
| How do we avoid contacting a lead twice? | [Lead recovery](#lead-recovery) | HubSpot, Make, email |
| Can a rep follow up without replaying a call? | [AI receptionist](#ai-receptionist) | Vapi, HubSpot, Airtable, Make |
| Can we bring existing lead lists into the CRM? | [Lead imports](#lead-imports) | CSV, field mapping, CRM dashboard |
| Which worker owns the next step? | [Task routing](#task-routing) | Airtable, Make, Slack |
| Can we compare posts without opening each one? | [Engagement reporting](#engagement-reporting) | Facebook Pages, Airtable, Make |
| How much footage are we planning to generate? | [AI video planning](#ai-video-planning) | Offline planning prototype |

## Lead recovery

A duplicate form submission and a failed CRM update need different responses. I built a workflow that checks repeat inquiries and records the customer reply separately from the CRM update. A recovery workflow handles eligible failures and flags unresolved records for attention.

**Try it** — Choose **CRM offline**, then **Retry the update**. The example goes from one pending record to one saved record. The reply count stays at one.

[View the workflow diagram](visuals/lead-recovery.png)

## AI receptionist

I connected Vapi call reports to HubSpot contact matching and call notes. Requests for a visit can alert the sales team. Airtable tracks completed steps so a retry can check what has already happened.

**Try it** — Switch from an appointment request to a general question. Both leave a note in the example. Only the appointment request needs a sales alert. A request still needs confirmation from the team.

[View the call handoff](visuals/call-intake.png)

## Lead imports

A dealership export might use “Cell” where a CRM expects “Phone.” I expanded support for different CSV formats and corrected an import that could stall. A dashboard gives staff a place to review incoming leads before follow-up.

**Try it** — Choose **Two phone fields**. The mapping example highlights both source columns so a reviewer can choose the right value.

[View the import review](visuals/imports.png)

## Task routing

When agents share a queue, a second worker can try to claim an assignment already in progress. I designed ownership checks, progress tracking and Slack notifications for completed, failed or stalled tasks.

**Try it** — Compare a competing claim with a timeout. The first example preserves the original owner. The second surfaces an assignment for attention.

[View the ownership checks](visuals/task-routing.png)

## Engagement reporting

I built a scheduled workflow that retrieves Facebook reactions and comments for selected posts and writes both counts back to Airtable. I verified successful runs on December 7, 14, 21 and 28, 2026.

**Try it** — Replay a snapshot. The example keeps the most recent count per post. A missing count is separately flagged so the reviewer can distinguish incomplete data from zero engagement.

[View the reporting cycle](visuals/social-reporting.png)

## AI video planning

**Planning prototype** · I built an offline tool for organizing shot references, timing and camera notes. A producer can estimate the work involved in a sequence and spot missing inputs before allocating rendering time.

**Try it** — Extend a shot by three seconds at 24 frames per second. The planned workload increases by 72 frames. No render starts.

[View the shot review](visuals/planner.png)

## Technical review

The examples use plain JavaScript. Run the checks with Node.js 20 or later.

```sh
node --test examples.test.js
```

The tests cover duplicate events, failed writes, call replays, conflicting fields, ownership changes, missing metrics and invalid durations. The functions operate on small in-memory samples. They illustrate expected behavior and omit provider connections, customer records and production infrastructure. The ownership example processes events in sequence and does not simulate concurrent database transactions.

© 2026 Indigo AI Solutions. All rights reserved.
