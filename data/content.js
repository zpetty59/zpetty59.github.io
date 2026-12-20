/* ============================================================
   EDIT YOUR SITE HERE. Everything on the site comes from this file.
   - Photos: drop files in /images, then put the path in the list.
   - Missing photos show a labeled placeholder, so nothing breaks.
   ============================================================ */
const SITE = {
  name: "Zoe Petty",
  role: "Bioengineering student at UC Berkeley",
  headline: "I build medical devices and surgical robots.",
  intro: "Bioengineering major with an EECS minor, graduating May 2027. I design and prototype hardware that helps surgeons operate more safely and precisely.",
  headshot: "images/headshot.jpg",
  location: "Berkeley, California",
  email: "you@berkeley.edu",            // <- change
  linkedin: "https://www.linkedin.com/in/your-handle", // <- change
  github: "https://github.com/your-handle",            // <- change
  resumePdf: "assets/Zoe_Petty_Resume.pdf",            // <- put your PDF here
  focus: ["Surgical robotics", "Medical devices", "Mechatronics", "Design for clinical use"]
};

const BIO = [
  "I'm a bioengineering student at UC Berkeley with a minor in EECS, graduating in May 2027. I'm drawn to the place where mechanical design, electronics, and clinical need meet.",
  "I've worked at Spiro Robotics, Eko Health, and Germinal Biotech, and done research in the Javey, Shadden, and Okamoto labs. I'm also Co-Design Manager at Invention Corps of Berkeley, where student teams build hardware with industry partners.",
  "I'm looking for roles in surgical robotics and medical devices. (Edit this paragraph with what excites you most.)"
];

/* Employment: newest first. Add or remove blocks freely. */
const EXPERIENCE = [
  { title: "Co-Design Manager", org: "Invention Corps of Berkeley", place: "Berkeley, CA",
    dates: "Start — Present",
    bullets: ["Lead student hardware design teams on projects with industry partners.", "Edit: add a result or number (team size, devices shipped, partners)."],
    tags: ["Project management", "Co-design", "Medical devices"] },
  { title: "Intern", org: "Spiro Robotics", place: "Location", dates: "Month Year — Month Year",
    bullets: ["Edit: what you built or improved.", "Edit: tools, testing, and outcome."], tags: ["Robotics", "Prototyping"] },
  { title: "Intern", org: "Eko Health", place: "Location", dates: "Month Year — Month Year",
    bullets: ["Edit: what you built or improved.", "Edit: tools, testing, and outcome."], tags: ["Medical devices", "Testing"] },
  { title: "Intern", org: "Germinal Biotech", place: "Location", dates: "Month Year — Month Year",
    bullets: ["Edit: what you built or improved.", "Edit: tools, testing, and outcome."], tags: ["Biotech"] },
  { title: "Undergraduate Researcher", org: "Javey, Shadden & Okamoto Labs, UC Berkeley", place: "Berkeley, CA", dates: "Month Year — Month Year",
    bullets: ["Edit: one bullet per lab, or split this into three entries."], tags: ["Research"] },
  { title: "Swim Coach", org: "Team name", place: "Location", dates: "Year — Present",
    bullets: ["Edit: ages coached, team size, what you teach."], tags: ["Leadership", "Coaching"] }
];

const EDUCATION = [
  { school: "University of California, Berkeley", detail: "B.S. Bioengineering, Minor in EECS", dates: "Expected May 2027", logo: "images/berkeley.png" },
  { school: "National University of Singapore", detail: "UC Berkeley Global Internships program", dates: "May 2024 — July 2024", logo: "" }
];

const SKILLS = [   // Edit every list to match what you actually use
  { group: "Design", items: ["CAD (e.g. SolidWorks, Fusion 360)", "3D printing", "Rapid prototyping"] },
  { group: "Electronics", items: ["Microcontrollers (ESP32)", "Wiring and PCB basics", "Servo and motor control"] },
  { group: "Code", items: ["Python", "C/C++", "MATLAB"] },
  { group: "Robotics", items: ["Inverse kinematics", "Computer vision (YOLO)", "ROS (if used)"] },
  { group: "Medical devices", items: ["Design controls", "User interviews", "Reliability testing"] }
];

/* Outside of work: add a block, then list photo paths. */
const OUTSIDE = [
  { title: "Swimming and coaching", text: "Edit: a few sentences about what it means to you.", photos: ["images/outside/swim-1.jpg", "images/outside/swim-2.jpg", "images/outside/swim-3.jpg"] },
  { title: "Add an interest", text: "Edit: hiking, cooking, travel, anything.", photos: ["images/outside/interest-1.jpg", "images/outside/interest-2.jpg"] }
];

/* Projects: each card opens a detail view. A section has a heading, text, and optional images. */
const PROJECTS = [
  { id: "rib-fixation", title: "Rib Fracture Stabilization (SSRF)", year: "2026",
    summary: "Capstone on surgical stabilization of rib fractures, informed by interviews with surgeons at Stanford and UCSF.",
    cover: "images/projects/rib-fixation-cover.jpg", tags: ["Surgical devices", "User research", "Capstone"],
    sections: [
      { heading: "Overview", text: "Edit: the clinical problem and why current fixation is hard.", images: [] },
      { heading: "My role", text: "Edit: what you owned.", images: [] },
      { heading: "Process", text: "Edit: interviews, requirements, concepts, prototypes.", images: [{ src: "images/projects/rib-fixation-1.jpg", caption: "Edit: caption" }] },
      { heading: "Results", text: "Edit: what you learned or built.", images: [] }
    ] },
  { id: "wrench-sorter", title: "Wrench-Sorting Robot", year: "2026",
    summary: "Robot arm that identifies wrenches with YOLO segmentation and sorts them into bins located by ArUco tags.",
    cover: "images/projects/wrench-cover.jpg", tags: ["Robotics", "Computer vision", "Inverse kinematics"],
    sections: [
      { heading: "Overview", text: "Edit: goal and constraints.", images: [] },
      { heading: "Approach", text: "Edit: vision pipeline, kinematics, bin localization.", images: [{ src: "images/projects/wrench-1.jpg", caption: "Edit: caption" }] },
      { heading: "Results", text: "Edit: success rate, demo, lessons.", images: [] }
    ] },
  { id: "me102b", title: "ME102B Mechatronics Project", year: "2026",
    summary: "Two ESP32s communicating over Wi-Fi to drive STS3215 bus servos.",
    cover: "images/projects/me102b-cover.jpg", tags: ["Mechatronics", "Embedded", "Fritzing"],
    sections: [
      { heading: "Overview", text: "Edit: what it does.", images: [] },
      { heading: "Electronics", text: "Edit: wiring, servo driver boards, networking.", images: [{ src: "images/projects/me102b-1.jpg", caption: "Wiring diagram" }] }
    ] }
];
