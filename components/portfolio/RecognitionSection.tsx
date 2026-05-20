export function RecognitionSection() {
  const certifications = [
    {
      title: "Responsive Web Design",
      organization: "L&T EduTech",
      year: "",
    },
    {
      title: "Soft Skill Development",
      organization: "NPTEL",
      year: "",
    },
    {
      title: "Negotiation Skills and Effective Communication",
      organization: "Coursera",
      year: "",
    },
    {
      title: "Time Management Skills",
      organization: "Infosys Springboard",
      year: "",
    },
    {
      title: "Generative AI",
      organization: "Google Skills",
      year: "",
    },
  ];

  return (
    <section>
      <div className="mb-6">
        <span className="text-gray-900 text-base inline-block border px-3 border-gray-300 rounded-lg mb-4 bg-gray-50 capitalize text-center">
          CERTIFICATIONS
        </span>
      </div>
      <div className="space-y-4">
        {certifications.map((item) => (
          <div
            key={item.title}
            className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-200 ease-in-out"
          >
            <div className="px-3 py-1">
              <div className="flex items-center justify-between">
                <div className="pl-2 pb-1">
                  <h3 className="text-gray-900 text-sm sm:text-base">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600">
                    {item.organization}
                  </p>
                </div>
                {item.year && (
                  <span className="text-[12px] text-gray-500">{item.year}</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
