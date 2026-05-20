export function ProjectsSection() {
  const projects = [
    {
      title: "Attendance Management System using Cloud Computing",
      icon: "AMS",
      period: "",
      description:
        "A cloud-based attendance management system featuring secure cloud storage, real-time tracking, automated report generation, and easy accessibility from any internet-connected device.",
      highlights: [
        "Cloud-Based Storage for secure access and backup",
        "Real-Time Tracking for instant attendance monitoring",
        "Automation & Accuracy reducing manual errors",
        "Easy Accessibility from anywhere",
      ],
    },
    {
      title: "Student Record System using C++",
      icon: "SRS",
      period: "",
      description:
        "A Student Record System in C++ to manage student details including roll number, name, marks, and grades with core CRUD operations and file handling for data persistence.",
      highlights: [
        "CRUD operations for student records",
        "File handling for accurate storage and retrieval",
        "75% efficiency improvement over manual management",
      ],
    },
    {
      title: "Bank Management System using Python",
      icon: "BMS",
      period: "",
      description:
        "A secure, user-friendly bank management system using Python, MySQL, and HTML/CSS with automation for account creation, balance enquiries, deposits, withdrawals, and account closure.",
      highlights: [
        "Built with Python, MySQL, and HTML/CSS",
        "Automated banking operations",
        "Real-time balance updates and loan interest calculations",
      ],
    },
  ];

  return (
    <section>
      <div className="mb-6">
        <span className="text-gray-900 text-base inline-block border px-3 border-gray-300 rounded-lg mb-4 bg-gray-50 capitalize text-center">
          PROJECTS
        </span>
      </div>
      <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-4">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white rounded-lg border overflow-hidden hover:shadow-lg hover:scale-[1.02] transition-all duration-300 ease-in-out cursor-pointer flex flex-col h-full"
          >
            <div className="h-40 bg-white p-3">
              <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-md">
                <span className="text-gray-600 text-4xl text-center px-4">
                  {project.icon}
                </span>
              </div>
            </div>

            <div className="p-4 flex-1 flex flex-col">
              <h3 className="text-base text-gray-900 mb-1">{project.title}</h3>
              <p className="text-gray-600 text-sm mb-3">
                {project.description}
              </p>
              <ul className="space-y-1 mt-auto">
                {project.highlights.map((point, idx) => (
                  <li
                    key={idx}
                    className="text-gray-500 text-xs flex items-start"
                  >
                    <span className="text-gray-400 mr-2">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
