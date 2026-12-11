// Course data for CSCI 1063U, Winter 2027 (Mon labs, Wed/Fri lectures, Jan 11 - Apr 9)
const courseData = {
    sessions: [
		{
            date: "Jan 13",
            title: "The Roadmap",
            subtitle: "Course Intro",
            frontMatter: [
                "Start by physically placing a robot on the desk",
                '"By April, this thing will drive into a maze it has never seen before and find its way out."',
                "Course is about: Programming under uncertainty, Iteration not correctness, Learning by making things slightly better",
                'Show failing robot: "If your robot never fails, you are not pushing it hard enough."',
                "Structure: Robotics = making things work, Labs = making code professional"
            ],
            activity: [
                "Students form pairs",
                "Inspect robot kit (don't open yet)",
                "Write down: One thing excited to build, One thing that will be hard"
            ],
            regroup: ["Collect expectations", "Preview: making C++ run on hardware"]
        },
		{
            date: "Jan 15",
            title: "Settling In for a Good Time",
            subtitle: "Environment Setup",
			isActivity: true,
            frontMatter: [
                "Live demo: Open Arduino IDE, show setup() and loop()",
                "setup() runs once, loop() runs forever, robot always executing code",
                'Compilation cycle: "Write → Upload → Observe → Adjust"',
                "Example: Blink LED - what happens if delay changes from 500 to 50?"
            ],
            activity: [
                "Install Arduino IDE",
                "Upload Blink sketch",
                "Modify timing or behavior",
                "Focus on toolchain issues and reading error messages"
            ],
            regroup: ["What went wrong?", "How long did it take to fix?"]
        },
		{
            date: "Jan 20",
            title: "Hardware? What's That?",
            subtitle: "Robot Kits",
			isActivity: true,
            frontMatter: [
                "Open kit and name components: Motors, Motor driver, Sensors, Battery",
                '"The robot does nothing on its own. Everything happens because your code tells it to."',
                "Explain motors: Speed, Direction, Left vs right mismatch"
            ],
            activity: [
                "Assemble basic rover",
                "Power it on and test motor wiring",
                "Questions: What if left faster than right? What does '100' mean?"
            ],
            regroup: ["Common issues: Reversed motors, Loose wires, Dead batteries"]
        },
		{
            date: "Jan 22",
            title: "Asimov's Laws",
            subtitle: "Basic Robotics",
			isActivity: true,
            frontMatter: [
				"First Law: A robot may not injure a human being or, through inaction, allow a human being to come to harm.",
				"Second Law: A robot must obey orders given it by human beings except where such orders would conflict with the First Law.",
				"Third Law: A robot must protect its own existence as long as such protection does not conflict with the First or Second Law.",
				"Zeroth Law: A robot may not harm humanity, or, by inaction, allow humanity to come to harm (supersedes the other three).",
                '"A robot is just if statements connected to motors."',
                "Loop: Read sensors → Make decision → Move motors → Repeat",
                '"Your robot has no ethics. It will happily drive into a wall unless you stop it."'
            ],
            activity: [
                "Implement forward, stop, turn",
                "Combine simple behaviors",
                "Questions: What if runs forever? What when nothing detected?"
            ],
            regroup: ["Infinite loops are the point", "Timing matters"]
        },
		{
            date: "Jan 27",
            title: "Speaker TBA",
            subtitle: "Guest Speaker #1",
            isGuest: true,
            frontMatter: [
                "Speaker details will be posted here once confirmed."
            ],
            activity: [
                "Attentively listen to the presentation",
                "Actively participate and ask questions",
                "Take notes to prepare for your reflection submission"
            ],
            regroup: ["How does this relate to our course?", "What questions do you have for our speaker?"]
        },
		{
            date: "Jan 29",
            title: "Ride the Line",
            subtitle: "Simple Robotics Use Case",
			isActivity: true,
            frontMatter: [
                "Show line-following course",
                "Sensors give numbers, not directions",
                '"This is not AI. This is disciplined guessing."'
            ],
            activity: [
                "Read raw sensor values",
                "Tune thresholds",
                "Achieve stable line following",
                "Log values to Serial Monitor"
            ],
            regroup: ["Why tuning matters", "Why different robots behave differently"]
        },
		{
            date: "Feb 3",
            title: "Roboevolution",
            subtitle: "Modification of Robots",
			isActivity: true,
            frontMatter: [
                "Remember: Sensor In --> Motor Out",
                "In order to maintain usefulness, our robots will need to evolve to make use of all of their abilities.",
                "Knowing how to interpret data and apply it to a use case is a key aspect to this evolution."
            ],
            activity: [
                "Investigate the two sensors we have yet to include (gyro, ultrasonic) and the data they provide.",
                "Work on using the data from these sensors to control the behaviour of your robot in some way (possibly include the servo motor).",
                "Show me a demo that uses every ability we have: line following, distance, precise turns, movement in all directions, etc.)."
            ],
            regroup: ["What types of data do the sensors provide?", "What was your thought process for turning the data into behaviour?"]
        },
		{
            date: "Feb 5",
            title: "It's Alive",
            subtitle: "Simple Automation",
			isActivity: true,
            frontMatter: [
                "Introduce states intuitively",
                "Example: enum RobotState { DRIVING, AVOIDING };",
                '"Instead of \'what should I do?\' ask \'what mode am I in?\'"'
            ],
            activity: [
                "Implement obstacle avoidance",
                "Use ultrasonic sensor",
                "Transition between behaviors"
            ],
            regroup: ["What makes behavior feel 'alive'"]
        },
		{
            date: "Feb 10",
            title: "Robo Swap",
            subtitle: "Inherited Projects",
			isActivity: true,
            frontMatter: [
                '"Today you are not programmers. You are archaeologists."',
                "Receive another group's robot and code",
                "Job: understand it, not rewrite it",
                "Strategies: Read before run, Change one thing at a time, Observe before judging"
            ],
            activity: [
                "Receive different robot + repository",
                "Compile, upload, make it work",
                "Add Serial.print statements",
                "Comment instead of delete"
            ],
            regroup: ["Understanding intent vs fixing bugs?", "What code features helped?"]
        },
		{
            date: "Feb 12",
            title: "It's a Race!",
            subtitle: "Simple Course Navigation",
            isDeliverable: true,
            frontMatter: [
                "Phase 1: your robot autonomously solves the maze, from various starting positions",
                '"Today is not about speed. It\'s about repeatability."',
                "Grading: 5 pts first solve, 2 pts second solve, 1 pt third solve, 1 pt video, 1 pt code quality"
            ],
            activity: [
                "Return to own robot and code",
                "Run the maze from different starting positions, iterating between attempts",
                "Does robot recover from small errors? Do changes improve or worsen behavior?",
                "After class: record a video of your robot navigating a similar maze of your own construction",
                "Submit your complete maze-solving code, the video, and any other documentation you feel is necessary"
            ],
            regroup: ["What failed most often?", "What 'fixes' caused new problems?"]
        },
		{
            date: "Feb 15-19",
            title: "No Class",
            subtitle: "Study Week",
            frontMatter: ["Winter study week, no labs or lectures."],
            activity: ["Rest, catch up, and plan your robot's next steps."],
            regroup: ["See you Monday, Feb 22 for Lab 5."]
        },
		{
            date: "Feb 24",
            title: "Speaker TBA",
            subtitle: "Guest Speaker #2",
            isGuest: true,
            frontMatter: [
                "Speaker details will be posted here once confirmed."
            ],
            activity: [
                "Attentively listen to the presentation",
                "Actively participate and ask questions",
                "Take notes to prepare for your reflection submission"
            ],
            regroup: ["How does this relate to our course?", "What questions do you have for our speaker?"]
        },
		{
            date: "Feb 26",
            title: "Don't Tell Me What to Do",
            subtitle: "Documentation",
			isActivity: true,
            frontMatter: [
                '"Everything that annoyed you two weeks ago — today you fix that."',
                "Documentation answers: What does it do? How to make it do that? What goes wrong?",
                "README structure: Overview, Hardware assumptions, How to run, Known issues"
            ],
            activity: [
                "Write or improve README and inline comments",
				"Refactor or restructure your code base for readability and comprehension",
                "Run own setup instructions from scratch (on a different machine?)",
                "Write for 'future you'",
				"Make sure you move from a collection of files to a project - have a repo, combine various functions into single project, etc.",
				"By the end of today (11:59pm), submit a link to your public repo for this project, including a readme, updated code, and consistent project structure."
            ],
            regroup: ["What assumptions were discovered?", "What changed by writing things down?", "Are you proud of the updates you've made?"]
        },
		{
            date: "Mar 3",
            title: "They Grow So Fast",
            subtitle: "Enhancements to Robots",
			isActivity: true,
            frontMatter: [
                '"Your robot works. Now make it do more without breaking."',
                "Enhancement categories: Feedback, Modes, Additional sensing, Better recovery",
                '"Every new feature is a chance to break something old."'
            ],
            activity: [
                "Choose at least one enhancement",
                "Integrate into existing behavior",
                "Watch for: Code duplication, Hard-coded timing, Tangled logic"
            ],
            regroup: ["What enhancements caused friction?", "Which felt 'worth it'?"]
        },
		{
            date: "Mar 5",
            title: "Time, I Need More Time",
            subtitle: "Work Day",
            frontMatter: [
				'Dr. Rapos will not be here today (unsupervised students, oh no!). But you are still expected to come to class (responsibility, oh no!).',
                '"Goal: not to add features, but to reduce surprises."'
            ],
            activity: [
				"Someone take a group selfie of the class and email it to Dr. Rapos so he doesn't feel left out.",
                "Refactor and test repeatedly - your code should be fully functional, correct, coherent, and well structured.",
                "Remove dead code",
                "What does robot do when confused?",
				"Ensure your methods are robust; add error checking; account for the unexpected."
            ],
            regroup: ["Group discussion: Bug fixed, Bug decided to live with, Lessons Learned"]
        },
		{
            date: "Mar 10",
            title: "Teach an Old Dog New Tricks",
            subtitle: "Further Autonomy",
			isActivity: true,
            frontMatter: [
                '"Making decisions based on past information."',
                "Memory enables planning, Planning enables exploration"
            ],
            activity: [
                "Add memory-based behavior: Remember last obstacle, Prefer unexplored paths",
                "Use clear variable names"
            ],
            regroup: ["What changed with memory?", "What new bugs appeared?"]
        },
		{
            date: "Mar 12",
            title: "College Already?",
            subtitle: "Aligning Our Robots",
			isActivity: true,
            frontMatter: [
                "For a fair chance at success, everyone needs to learn the same tools.",
                "In order to set the playing field for the final assessment, examine your robot's shortcomings and resolve them."
            ],
            activity: [
                "Observe any features missing from the list below, and begin resolving them so that your robot is fully functional.",
                "Today, you must show at least one of these features having been corrected/implemented, but all others will need to be addressed moving forward.",
				'You should focus on a modular design, as some of these features may be contradictory, and you will need to be able to "plug-and-play" as needed.',
                "Your robot must be able to: drive in a straight (forward and backward) line without veering off course, precisely rotate any given degree (1-359) in both directions, detect its distance from an object in front of it, avoid lines when driving alongside them (lines as walls), stay on a line when driving on top of them (line tracking), stop before crossing a line (walls, finish lines), evaluate the appropriate direction to turn at a wall, and provide status information using your LED."
            ],
            regroup: ["Why is modularity important?", "What was difficult about this task?"]
        },
		{
            date: "Mar 17",
            title: "Speaker TBA",
            subtitle: "Guest Speaker #3",
            isGuest: true,
            frontMatter: [
                "Speaker details will be posted here once confirmed."
            ],
            activity: [
                "Attentively listen to the presentation",
                "Actively participate and ask questions",
                "Take notes to prepare for your reflection submission"
            ],
            regroup: ["How does this relate to our course?", "What questions do you have for our speaker?"]
        },
		{
            date: "Mar 19",
            title: "Backpacking Europe",
            subtitle: "Exploration and Experimentation",
            isDeliverable: true,
            frontMatter: [
                '"Not about flashiness. It\'s about originality and autonomy."',
                "Requirements: New capability, Autonomous, Demonstrable"
            ],
            activity: [
                "Demo: Explain what's new, Show it working, Discuss limitations",
                "Questions: What would break this? Improve with more time?"
            ],
            regroup: ["Celebrate variety", "Preview robustness phase"]
        },
		{
            date: "Mar 24",
            title: "You're the Best, Around!",
            subtitle: "Robustness, Testing, Optimization",
			isActivity: true,
            frontMatter: [
                '"How confident are you that this will work tomorrow?"',
                "Discuss: Repeated trials, Edge cases, Sensor noise"
            ],
            activity: [
                "Run repeated trials and log failures",
                "Add guards and fallbacks",
                "What's worst input? What does failure look like?"
            ],
            regroup: ["Common failure modes", "Best robustness improvements"]
        },
		{
            date: "Mar 26",
            title: "No Class",
            subtitle: "Good Friday",
            frontMatter: [
                "Enjoy the time off."
            ],
            activity: [
                "Relax"
            ],
            regroup: ["Back on Monday for Lab 10, then Robotics Trials on Wednesday."]
        },
		{
            date: "Mar 31",
            title: "Robotics Trials and Training",
            subtitle: "Practice Day",
			isActivity: true,
            frontMatter: [
                "Trials simulate contest conditions",
                "Variation is intentional"
            ],
            activity: [
                "Multiple maps with slight layout changes",
                "Repeated attempts",
                "Observe patterns rather than perfection"
            ],
            regroup: ["What strategies generalized?", "What was brittle?"]
        },
		{
            date: "Apr 2",
            title: "Speaker TBA",
            subtitle: "Guest Speaker #4",
            isGuest: true,
            frontMatter: [
                "Speaker details will be posted here once confirmed."
            ],
            activity: [
                "Attentively listen to the presentation",
                "Actively participate and ask questions",
                "Take notes to prepare for your reflection submission"
            ],
            regroup: ["How does this relate to our course?", "What questions do you have for our speaker?"]
        },
		{
            date: "Apr 7",
            title: "Innovative Computing Expo",
            subtitle: "Showcase Day",
            frontMatter: [
                "Class time is spent at the Innovative Computing Expo (location and timing to be announced).",
                "This is not a graded deliverable in this course."
            ],
            activity: [
                "Visit the expo and see what other students have built",
                "Talk to at least one other team about how they tested their project",
                "Bring your robot if you have been asked to demo it"
            ],
            regroup: ["What ideas could you borrow for your own robot?", "Phase 3 (Executable Testing) is due Friday."]
        },
		{
            date: "Apr 9",
            title: "A Rested and Tested Robot",
            subtitle: "Executed Tests",
            isDeliverable: true,
            frontMatter: [
                "Phase 3: Executable Testing",
                "Your robot's behaviours should be checked by tests you can run again, not just by watching a demo.",
                "Builds on the robustness work from Mar 24: repeated trials, edge cases, sensor noise."
            ],
            activity: [
                "Run your tests live and show the results",
                "Show at least one test that catches a failure or edge case",
                "Explain what each test checks and why it matters"
            ],
            regroup: [
                "What did testing reveal that demos did not?",
                "Preview of the Phase 4 Robotics Competition: the elements of the final course (details stay a secret! 🤫)"
            ]
        },
		{
            date: "Exam Period",
            title: "Robotics Competition",
            subtitle: "Phase 4: Final Delivery (date and room TBA)",
			isDeliverable: true,
            frontMatter: [
                "This brings it all together.",
				"You will use all of the skills and knowledge from the semester to ensure your success."
            ],
            activity: [
                "TBD - its a secret! 🤫"
            ],
            regroup: ["You did it! (hopefully, this is a static webpage)"]
        }
    ],
    labs: [
        {
            number: 1,
            date: "Jan 18",
            title: "Setup and Source Control",
            objective: "Establish a professional project foundation.",
            deliverables: ["Git repository", "Initial project skeleton", "README with project description"],
            grading: {
                points: 5,
                weight: 4,
                criteria: [
                    "(2) Repository exists with meaningful commit history",
                    "(1) README describes project purpose and chosen tech stack",
                    "(1) Project builds/runs on a fresh clone",
                    "(1) Reasonable directory structure"
                ]
            },
            pitfalls: ["Single giant 'initial commit'", "README says what but not why"],
            guidance: ["Repository exists, builds, README explains project idea.", "Repository shows history of commits, directory structure is clean and modular."]
        },
        {
            number: 2,
            date: "Jan 25",
            title: "Collaboration and Branching",
            objective: "Use branches and pull requests effectively.",
            deliverables: ["Feature branch", "Pull request with review comments", "Merged feature"],
            grading: {
                points: 5,
                weight: 4,
                criteria: [
                    "(2) Feature developed on a non-main branch",
                    "(1) Pull request includes description",
                    "(1) Evidence of review (comment or response)",
                    "(1) Clean merge (no broken main branch)"
                ]
            },
            guidance: ["Feature branch exists, merged cleanly.", "Pull request shows discussion and thoughtful review."]
        },
        {
            number: 3,
            date: "Feb 1",
            title: "Documentation",
            objective: "Make the project understandable to outsiders.",
            deliverables: ["Expanded README", "Inline documentation", "Usage instructions"],
            grading: {
                points: 5,
                weight: 4,
                criteria: [
                    "(2) README includes build + run instructions",
                    "(1) Documents project structure or design",
                    "(1) Inline comments explain non-obvious logic",
                    "(1) Known limitations listed"
                ]
            },
            guidance: ["Basic README + some inline comments.", "README is detailed, structured, and clear."]
        },
        {
            number: 4,
            date: "Feb 8",
            title: "Code Quality",
            objective: "Improve maintainability and structure.",
            deliverables: ["Refactored code", "Style consistency"],
            grading: {
                points: 5,
                weight: 4,
                criteria: [
                    "(2) Clear separation of concerns",
                    "(1) Consistent naming and formatting",
                    "(1) Removal of duplication",
                    "(1) No 'dead code'"
                ]
            },
            guidance: ["Code is readable and runs.", "Clear modular structure, consistent style, minimal duplication."]
        },
        {
            number: 5,
            date: "Feb 22",
            title: "Introducing Testing",
            objective: "Add automated tests.",
            deliverables: ["Test framework setup", "Initial test suite"],
            grading: {
                points: 5,
                weight: 4,
                criteria: [
                    "(2) Tests run automatically",
                    "(1) Meaningful test cases",
                    "(1) Tests cover non-trivial logic",
                    "(1) Instructions for running tests"
                ]
            },
            guidance: ["Some basic tests that can be executed.", "Well-structured, meaningful tests covering edge cases."]
        },
        {
            number: 6,
            date: "Mar 1",
            title: "Continuous Integration",
            objective: "Automate builds/tests.",
            deliverables: ["CI configuration", "Passing pipeline"],
            grading: {
                points: 5,
                weight: 4,
                criteria: [
                    "(2) CI runs on every push/PR",
                    "(1) Build step included",
                    "(1) Tests included",
                    "(1) CI status visible in repo"
                ]
            },
            guidance: ["CI triggers on push and runs basic build/tests.", "CI clearly reports errors, passes consistently."]
        },
        {
            number: 7,
            date: "Mar 8",
            title: "Packaging and Versioning",
            objective: "Prepare for release.",
            deliverables: ["Versioned release", "Packaging mechanism"],
            grading: {
                points: 5,
                weight: 4,
                criteria: [
                    "(2) Semantic versioning used",
                    "(1) Release notes included",
                    "(1) Packaged artifact produced",
                    "(1) Installation instructions updated"
                ]
            },
            guidance: ["Version tag exists, basic release notes.", "Well-structured release, clear versioning, artifact installs cleanly."]
        },
        {
            number: 8,
            date: "Mar 15",
            title: "Containerization",
            objective: "Ensure environment reproducibility.",
            deliverables: ["Container configuration", "Containerized build/run"],
            grading: {
                points: 5,
                weight: 4,
                criteria: [
                    "(2) Container builds successfully",
                    "(1) App runs inside container",
                    "(1) README updated with container usage",
                    "(1) No hardcoded local paths"
                ]
            },
            guidance: ["Container builds and runs simple app.", "Container fully reproduces dev environment with correct dependencies."]
        },
        {
            number: 9,
            date: "Mar 22",
            title: "Benchmarking & Profiling",
            objective: "Measure performance.",
            deliverables: ["Benchmark or profiling results", "Analysis write-up"],
            grading: {
                points: 5,
                weight: 4,
                criteria: [
                    "(2) Clear performance metric defined",
                    "(1) Tool used appropriately",
                    "(1) Results documented",
                    "(1) Bottleneck identified"
                ]
            },
            guidance: ["Basic timing or profiling results.", "Thoughtful analysis, clear metrics, insights for optimization."]
        },
        {
            number: 10,
            date: "Mar 29",
            title: "Optimization & Integration",
            objective: "Make targeted improvements.",
            deliverables: ["Performance improvement", "Integrated components"],
            grading: {
                points: 5,
                weight: 4,
                criteria: [
                    "(2) Measurable improvement",
                    "(1) Optimization justified",
                    "(1) No regression introduced",
                    "(1) Updated benchmarks"
                ]
            },
            guidance: ["Improvement demonstrated.", "Well-justified, measurable, and integrated improvements."]
        },
        {
            number: 11,
            date: "Apr 5",
            title: "Professional Release & Reflection",
            objective: "Demonstrate professional readiness.",
            deliverables: ["Final release", "Reflection document"],
            grading: {
                points: 5,
                weight: 4,
                criteria: [
                    "(2) Final release polished and tagged",
                    "(1) Documentation complete",
                    "(1) Reflection on tradeoffs and lessons",
                    "(1) Clear future work identified"
                ]
            },
             guidance: ["Functional final release, reflection covers main lessons.", "Polished release, detailed reflection with insights."]
        }
    ]
};
