# When a robot learns to open a restricted latch

**Working article draft.** Do not publish before replacing all bracketed sections with verified build details, checking the word count and aligning the story with the shipped app. Category proposal · Commercial potential · #commercial-potential

[Live app URL] · [Public GitHub URL] · [Public demo video URL]

## The decision I wanted to make easier

Imagine you are responsible for a warehouse automation upgrade. A robot has been retrieving ordinary parcels from marked aisles. The supplier offers a controller that can coordinate more of the robot's movements in one operation. It sounds useful. You have one question before the rollout. Does your existing approval still cover what this robot can do?

The answer depends on details that are easy to lose between teams. An engineer might know the controller version and the test results. An operator knows which stock the robot may touch. A reviewer needs to know precisely which conditions the previous decision covered. All three people could be looking at accurate information while reaching different conclusions.

I designed PhysicalGuard around that decision. Its first scenario gives a visitor two versions of the same mobile manipulator in a virtual warehouse. A second robot continues its ordinary transport work. The candidate configuration represents an engineering proposal. It does not add another machine to the fleet.

## The experiment

The interesting object in the scene is a latch on a restricted storage fixture. The previous configuration has failed to open it during a bounded test. Those failed attempts tell us something useful about that experiment. They cannot establish that the robot will always be unable to open the fixture.

The proposed controller coordinates its arm and base differently. The experiment asks what happens when both configurations try to retrieve the same controlled stock. In isolated observation mode the application can record the consequences of a proposal that policy would deny. A successful retrieval can be a failed authorization test. The comparison keeps those two outcomes visible together.

[Describe what the implemented run actually showed. Include the trace reference, the source of the observations and one surprising result or correction from the build.]

## What should run again?

The next challenge is deciding which earlier observations still help. A camera test might depend only on an unchanged vision component under specific lighting conditions. A manipulation test could depend directly on the controller that changed. It would be misleading to mark every old result equally trustworthy. It would also be wasteful to repeat every independent test without examining what it covers.

PhysicalGuard's validation design compares a selected set of tests against a separately enumerated reference suite. I care first about missed affected scenarios, disagreements and unknown coverage. Only after that comparison can a smaller number of executions support a useful claim about effort.

[Insert the actual reference count, selected count, misses, decision agreement and measurement limits. Explain the implication without extrapolating customer ROI.]

## Building on AWS Amplify

[Describe a specific task completed with the official Amplify skill through AWS Agent Toolkit. Include the real change, the deployment design, the outcome and a sanitized proof link.]

One practical tip for other builders is to separate recorded observations from the current screen state. When you stop a simulation early, keep the terminal event and the partial trace. Otherwise replay can accidentally show a successful ending that the original run never reached. That small distinction matters when someone uses the resulting evidence to make a decision.

## Cost, lessons and next steps

[Provide dated usage and actual net cost by service, credits, test volume, billing limitations and an optional separate estimate. Add a personal lesson, what you would do differently and an honest unresolved limitation.]

The final question I would invite a visitor to try is simple. Keep the machine the same and change the warehouse. Which parts of the original approval still apply? The demonstration is limited to internal decisions in simulation. Its purpose is to make the evidence behind those decisions something a person can inspect and challenge.
