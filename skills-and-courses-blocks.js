const SKILLS = [   // icon options: design, cube, chip, code, robot, people, medical, book
  { icon: "design", group: "CAD and Design", desc: "Part design, drawings, and manufacturability", items: ["CAD (edit: SolidWorks, Fusion 360...)", "Technical drawings", "Design for manufacturing"] },
  { icon: "cube", group: "Prototyping", desc: "Taking ideas from concept to working prototype", items: ["3D printing", "Rapid prototyping", "Hardware testing"] },
  { icon: "chip", group: "Electronics", desc: "Circuits, boards, and embedded systems", items: ["Microcontrollers (ESP32)", "PCB design", "Servo and motor control"] },
  { icon: "robot", group: "Robotics", desc: "Sensing, planning, and control", items: ["Inverse kinematics", "Computer vision (YOLO)", "ROS (if used)"] },
  { icon: "code", group: "Programming", desc: "Software for analysis and control", items: ["Python", "C/C++", "MATLAB"] },
  { icon: "medical", group: "Medical devices", desc: "Designing for clinical use", items: ["Design controls", "User interviews", "Reliability testing"] },
  { icon: "people", group: "Project and Team", desc: "Coordinating work from plan through delivery", items: ["Team leadership", "Cross-functional collaboration", "Industry partner projects"] }
];

const COURSES = [   // same card format as SKILLS; add "(planned)" or "(in progress)" to a title if needed
  { icon: "medical", group: "Bioengineering and Medical Devices", desc: "Biology, instrumentation, and device design", items: ["BIOENG 10 Intro to Biomedicine", "BIOENG 11 Engineering Molecules 1", "BIOENG 101 Instrumentation", "BIOENG 104 Transport Phenomena", "BIOENG 105 Engineering Devices 1", "BIOENG 192 Senior Design", "BIOENG 100 Ethics (planned)"] },
  { icon: "chip", group: "Electronics and Signals", desc: "Circuits, devices, and signal processing", items: ["EECS 16B Circuits and Devices", "ELENG 105 Microelectronic Devices", "ELENG 120 Signals and Systems", "MECENG 100 Electronics for IoT", "ELENG 66 Signals and Dynamics (planned)"] },
  { icon: "robot", group: "Robotics and Mechatronics", desc: "Building systems that sense and move", items: ["EECS C106A Intro to Robotics (in progress)", "MECENG 102B Mechatronics Design", "ENGIN 26 3D Modeling for Design"] },
  { icon: "code", group: "Computing, Math, and ML", desc: "Programming, optimization, and learning", items: ["ENGIN 7 Programming for Engineers", "COMPSCI 61B Data Structures", "BIOENG 145 Machine Learning", "EECS 127 Optimization (planned)", "MATH 53 Multivariable Calculus", "MATH 54 Linear Algebra and DiffEq"] },
  { icon: "book", group: "Natural Sciences", desc: "Chemistry and physics foundations", items: ["CHEM 1A/1AL General Chemistry", "CHEM 3A/3AL Organic Chemistry", "PHYSICS 7A and 7B"] }
];
