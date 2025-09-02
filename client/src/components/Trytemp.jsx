import { useState, useRef, useEffect } from "react";
import {
  Briefcase, GraduationCap, Lightbulb,
  User, Phone, Mail, Linkedin, Github, MapPin,
  Sparkles
} from "lucide-react";
import { useResume } from "../../context/ResumeContext";

const Temp10 = () => {
  const resumeRef = useRef(null);
  const { resumeData, setResumeData } = useResume();
  const [editMode, setEditMode] = useState(false);
  const [localData, setLocalData] = useState(resumeData);

  useEffect(() => {
    setLocalData(resumeData);
  }, [resumeData]);

  const handleFieldChange = (field, value) => {
    setLocalData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNestedChange = (section, index, key, value) => {
    const updated = [...localData[section]];
    updated[index][key] = value;
    setLocalData({ ...localData, [section]: updated });
  };

  const handleSave = () => {
    setResumeData(localData);
    setEditMode(false);
  };

  const handleCancel = () => {
    setLocalData(resumeData);
    setEditMode(false);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLocalData((prev) => ({ ...prev, profileImage: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const formatLink = (url) => {
    if (!url?.startsWith("http")) {
      return `https://${url}`;
    }
    return url;
  };

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col items-center p-6">
      <div
        ref={resumeRef}
        className="bg-white px-10 py-8 max-w-3xl w-full font-sans text-sm text-gray-800 leading-normal rounded-md shadow-sm"
      >
        {/* Header */}
        <header className="text-center mb-8">
          {editMode ? (
            <>
              <input
                type="text"
                value={localData.personalInfo.name}
                onChange={(e) =>
                  setLocalData((prev) => ({
                    ...prev,
                    personalInfo: { ...prev.personalInfo, name: e.target.value },
                  }))
                }
                className="text-4xl font-bold text-gray-900 tracking-tight w-full text-center mb-2"
              />
              <input
                type="text"
                value={localData.personalInfo.title}
                onChange={(e) =>
                  setLocalData((prev) => ({
                    ...prev,
                    personalInfo: { ...prev.personalInfo, title: e.target.value },
                  }))
                }
                className="text-lg text-indigo-600 w-full text-center"
              />
            </>
          ) : (
            <>
              <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
                {resumeData.personalInfo.name}
              </h1>
              <p className="text-lg text-indigo-600 mt-1">
                {resumeData.personalInfo.title}
              </p>
            </>
          )}

          {/* Contact */}
          <div className="mt-3 flex flex-wrap justify-center text-sm text-gray-600 gap-x-6 gap-y-2">
            {editMode ? (
              <>
                <input
                  type="text"
                  value={localData.personalInfo.email}
                  onChange={(e) =>
                    setLocalData((prev) => ({
                      ...prev,
                      personalInfo: { ...prev.personalInfo, email: e.target.value },
                    }))
                  }
                  placeholder="Email"
                  className="border px-2 py-1 rounded"
                />
                <input
                  type="text"
                  value={localData.personalInfo.phone}
                  onChange={(e) =>
                    setLocalData((prev) => ({
                      ...prev,
                      personalInfo: { ...prev.personalInfo, phone: e.target.value },
                    }))
                  }
                  placeholder="Phone"
                  className="border px-2 py-1 rounded"
                />
                <input
                  type="text"
                  value={localData.personalInfo.address}
                  onChange={(e) =>
                    setLocalData((prev) => ({
                      ...prev,
                      personalInfo: { ...prev.personalInfo, address: e.target.value },
                    }))
                  }
                  placeholder="Address"
                  className="border px-2 py-1 rounded"
                />
              </>
            ) : (
              <>
                <span className="flex items-center gap-1">
                  <Mail size={14} />
                  {resumeData.personalInfo.email}
                </span>
                <span className="flex items-center gap-1">
                  <Phone size={14} />
                  {resumeData.personalInfo.phone}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin size={14} />
                  {resumeData.personalInfo.address}
                </span>
              </>
            )}
          </div>

          {/* Socials */}
          <div className="mt-2 flex flex-wrap justify-center text-sm text-gray-600 gap-x-6 gap-y-2">
            {editMode ? (
              <>
                <input
                  type="text"
                  value={localData.personalInfo.linkedin}
                  onChange={(e) =>
                    setLocalData((prev) => ({
                      ...prev,
                      personalInfo: { ...prev.personalInfo, linkedin: e.target.value },
                    }))
                  }
                  placeholder="LinkedIn"
                  className="border px-2 py-1 rounded"
                />
                <input
                  type="text"
                  value={localData.personalInfo.github}
                  onChange={(e) =>
                    setLocalData((prev) => ({
                      ...prev,
                      personalInfo: { ...prev.personalInfo, github: e.target.value },
                    }))
                  }
                  placeholder="GitHub"
                  className="border px-2 py-1 rounded"
                />
              </>
            ) : (
              <>
                <a
                  href={formatLink(resumeData.personalInfo.linkedin)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-indigo-500 flex items-center gap-1"
                >
                  <Linkedin size={14} />
                  {resumeData.personalInfo.linkedin}
                </a>
                <a
                  href={formatLink(resumeData.personalInfo.github)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-indigo-500 flex items-center gap-1"
                >
                  <Github size={14} />
                  {resumeData.personalInfo.github}
                </a>
              </>
            )}
          </div>
        </header>

        {/* Summary */}
        <section className="mb-5">
          <h2 className="text-lg font-semibold text-gray-800 uppercase tracking-wide flex items-center gap-2">
            <User className="h-5 w-5 text-indigo-600" /> Professional Summary
          </h2>
          {editMode ? (
            <textarea
              value={localData.summary}
              onChange={(e) => handleFieldChange("summary", e.target.value)}
              className="border w-full p-2 rounded mt-2"
            />
          ) : (
            <p className="mt-2">{resumeData.summary}</p>
          )}
        </section>

        {/* Experience */}
        <section className="mb-5">
          <h2 className="text-lg font-semibold text-gray-800 uppercase tracking-wide flex items-center gap-2">
            <Briefcase className="h-5 w-5 text-indigo-600" /> Experience
          </h2>
          {localData.experience.map((exp, idx) => (
            <div key={idx} className="mb-4">
              {editMode ? (
                <>
                  <input
                    type="text"
                    value={exp.jobTitle}
                    onChange={(e) =>
                      handleNestedChange("experience", idx, "jobTitle", e.target.value)
                    }
                    placeholder="Job Title"
                    className="border w-full mb-1 p-1 rounded"
                  />
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) =>
                      handleNestedChange("experience", idx, "company", e.target.value)
                    }
                    placeholder="Company"
                    className="border w-full mb-1 p-1 rounded"
                  />
                  <textarea
                    value={exp.responsibilities.join("\n")}
                    onChange={(e) =>
                      handleNestedChange(
                        "experience",
                        idx,
                        "responsibilities",
                        e.target.value.split("\n")
                      )
                    }
                    className="border w-full p-2 rounded"
                  />
                </>
              ) : (
                <>
                  <h3 className="text-md font-semibold text-gray-900">{exp.jobTitle}</h3>
                  <p className="text-sm text-indigo-600">{exp.company}</p>
                  <ul className="list-disc list-inside space-y-1">
                    {exp.responsibilities.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          ))}
        </section>

        {/* Similar blocks for Education, Projects, Skills… */}
      </div>

      {/* Buttons */}
      <div className="mt-4">
        {editMode ? (
          <>
            <button
              onClick={handleSave}
              className="bg-green-600 text-white px-4 py-2 rounded mr-2"
            >
              Save
            </button>
            <button
              onClick={handleCancel}
              className="bg-gray-500 text-white px-4 py-2 rounded"
            >
              Cancel
            </button>
          </>
        ) : (
          <button
            onClick={() => setEditMode(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Edit
          </button>
        )}
      </div>
    </div>
  );
};

export default Temp10;
