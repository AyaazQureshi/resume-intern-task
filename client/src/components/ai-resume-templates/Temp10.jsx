import { useResume } from "../../context/ResumeContext";
import {
  Briefcase,
  GraduationCap,
  Lightbulb,
  User,
  Phone,
  Mail,
  Linkedin,
  Github,
  MapPin,
} from "lucide-react";

const Temp10 = () => {
  const { resumeData } = useResume();

  return (
    <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-2xl p-8">
      {/* Header */}
      <header className="text-center border-b-2 border-purple-600 pb-4 mb-6">
        <h1 className="text-3xl font-bold">{resumeData.name || "Your Name"}</h1>
        <p className="text-purple-600">{resumeData.title || "Your Title"}</p>
      </header>

      {/* Contact */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm text-gray-600 mb-6">
        <p className="flex items-center gap-2">
          <Mail size={16} /> {resumeData.email || "your@email.com"}
        </p>
        <p className="flex items-center gap-2">
          <Phone size={16} /> {resumeData.phone || "123-456-7890"}
        </p>
        <p className="flex items-center gap-2">
          <MapPin size={16} /> {resumeData.location || "Your City, Country"}
        </p>
        <p className="flex items-center gap-2">
          <Linkedin size={16} /> {resumeData.linkedin || "#"}
        </p>
        <p className="flex items-center gap-2">
          <Github size={16} /> {resumeData.github || "#"}
        </p>
      </div>

      {/* Summary */}
      <section className="mb-6">
        <h2 className="flex items-center text-xl font-semibold text-purple-700 mb-2">
          <User className="mr-2" size={20} /> Summary
        </h2>
        <p className="text-gray-700">
          {resumeData.summary ||
            "Passionate full-stack developer with 3+ years of experience..."}
        </p>
      </section>

      {/* Experience */}
      <section className="mb-6">
        <h2 className="flex items-center text-xl font-semibold text-purple-700 mb-2">
          <Briefcase className="mr-2" size={20} /> Experience
        </h2>
        {resumeData.experience?.length > 0 ? (
          resumeData.experience.map((exp, index) => (
            <div
              key={index}
              className="border-l-2 border-purple-500 pl-4 mb-4"
            >
              <h3 className="font-bold">{exp.title}</h3>
              <p className="text-sm text-gray-600">
                {exp.company} | {exp.duration}
              </p>
              <p className="text-gray-700">{exp.description}</p>
            </div>
          ))
        ) : (
          <div className="border-l-2 border-purple-500 pl-4">
            <h3 className="font-bold">Software Engineer</h3>
            <p className="text-sm text-gray-600">ABC Company | 2020 - Present</p>
            <p className="text-gray-700">
              Worked on full-stack applications using React, Node.js, and
              MongoDB.
            </p>
          </div>
        )}
      </section>

      {/* Education */}
      <section className="mb-6">
        <h2 className="flex items-center text-xl font-semibold text-purple-700 mb-2">
          <GraduationCap className="mr-2" size={20} /> Education
        </h2>
        {resumeData.education?.length > 0 ? (
          resumeData.education.map((edu, index) => (
            <div
              key={index}
              className="border-l-2 border-purple-500 pl-4 mb-4"
            >
              <h3 className="font-bold">{edu.degree}</h3>
              <p className="text-sm text-gray-600">
                {edu.institution} | {edu.year}
              </p>
            </div>
          ))
        ) : (
          <div className="border-l-2 border-purple-500 pl-4">
            <h3 className="font-bold">B.Tech in Computer Science</h3>
            <p className="text-sm text-gray-600">XYZ University | 2020</p>
          </div>
        )}
      </section>

      {/* Skills */}
      <section>
        <h2 className="flex items-center text-xl font-semibold text-purple-700 mb-2">
          <Lightbulb className="mr-2" size={20} /> Skills
        </h2>
        <div className="flex flex-wrap gap-2">
          {resumeData.skills?.length > 0 ? (
            resumeData.skills.map((skill, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm"
              >
                {skill}
              </span>
            ))
          ) : (
            <>
              <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                React
              </span>
              <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                Node.js
              </span>
              <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                MongoDB
              </span>
              <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                Express
              </span>
              <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                Tailwind CSS
              </span>
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default Temp10;
