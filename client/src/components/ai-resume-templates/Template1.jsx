// import React, { useState, useEffect, useRef } from 'react';
// import {
//   Eye, Edit3, Download, PlusCircle, Trash2, Briefcase, GraduationCap, Lightbulb,
//   User, Phone, Mail, Linkedin, Github, MapPin,
//   Sparkles, X, ChevronDown, ChevronUp
// } from 'lucide-react';

// const generateId = () => Date.now().toString();

// const initialResumeData = {
//   personalInfo: {
//     name: 'Alex Johnson',
//     title: 'Full Stack Developer',
//     email: 'alex.johnson@email.com',
//     phone: '+1 555-123-4567',
//     linkedin: 'linkedin.com/in/alexjohnson',
//     github: 'github.com/alexjohnson',
//     address: '123 Innovation Drive, Tech City, TX 75001',
//   },
//   summary: 'Highly motivated and results-oriented Full Stack Developer with 5+ years of experience in designing, developing, and deploying web applications. Proficient in JavaScript, React, Node.js, and Python.',
//   experience: [
//     {
//       id: generateId(),
//       jobTitle: 'Senior Software Engineer',
//       company: 'Innovatech Solutions Ltd.',
//       location: 'San Francisco, CA',
//       startDate: 'Jan 2021',
//       endDate: 'Present',
//       responsibilities: [
//         'Led a team of 5 developers...',
//         'Developed and maintained...',
//         'Collaborated with product managers...'
//       ],
//     },
//   ],
//   education: [
//     {
//       id: generateId(),
//       degree: 'Master of Science in Computer Science',
//       institution: 'Stanford University',
//       location: 'Stanford, CA',
//       graduationDate: 'May 2018',
//       details: 'Thesis on ML. GPA: 3.9/4.0',
//     },
//   ],
//   skills: ['JavaScript', 'React', 'Node.js'],
//   projects: [
//     {
//       id: generateId(),
//       name: 'Project Phoenix',
//       description: 'Full-stack platform with cart and payment.',
//       technologies: ['React, Node.js, MongoDB'],
//       link: 'github.com/alexjohnson/project-phoenix',
//     },
//   ],
// };

// const Section = ({ title, icon, children }) => (
//   <section className="mb-5">
//     <div className="flex items-center space-x-2 border-b border-gray-300 pb-1 mb-2">
//       <span className="text-indigo-600">{React.createElement(icon, { className: "h-5 w-5" })}</span>
//       <h2 className="text-lg font-semibold text-gray-800 uppercase tracking-wide">{title}</h2>
//     </div>
//     <div className="text-sm text-gray-700 leading-relaxed">
//       {children}
//     </div>
//   </section>
// );

// const Pill = ({ text }) => (
//   <span className="bg-indigo-100 text-indigo-700 text-xs font-medium mr-2 mb-2 px-2.5 py-0.5 rounded-full border border-indigo-300">
//     {text}
//   </span>
// );

// const Template1 = React.forwardRef(({ data }, ref) => {
//   const { personalInfo, summary, experience, education, skills, projects } = data;
//   return (
//     <div ref={ref} className="bg-white px-10 py-8 max-w-3xl mx-auto font-sans text-sm text-gray-800 leading-normal rounded-md shadow-sm printable-area">
//       <header className="text-center mb-8">
//         <h1 className="text-4xl font-bold text-gray-900 tracking-tight">{personalInfo.name}</h1>
//         <p className="text-lg text-indigo-600 mt-1">{personalInfo.title}</p>
//         <div className="mt-2 flex flex-wrap justify-center text-sm text-gray-600 gap-x-6 gap-y-2">
//           <span className="flex items-center gap-1"><Mail size={14}/>{personalInfo.email}</span>
//           <span className="flex items-center gap-1"><Phone size={14}/>{personalInfo.phone}</span>
//           <span className="flex items-center gap-1"><MapPin size={14}/>{personalInfo.address}</span>
//         </div>
//         <div className="mt-1 flex flex-wrap justify-center text-sm text-gray-600 gap-x-6 gap-y-2">
//           <a href={`https://${personalInfo.linkedin}`} className="hover:text-indigo-500 flex items-center gap-1"><Linkedin size={14}/>{personalInfo.linkedin}</a>
//           <a href={`https://${personalInfo.github}`} className="hover:text-indigo-500 flex items-center gap-1"><Github size={14}/>{personalInfo.github}</a>
//         </div>
//       </header>
//       {summary && <Section title="Professional Summary" icon={User}><p>{summary}</p></Section>}
//       {experience?.length > 0 && (
//         <Section title="Experience" icon={Briefcase}>
//           {experience.map(exp => (
//             <div key={exp.id} className="mb-4">
//               <h3 className="text-md font-semibold text-gray-900">{exp.jobTitle}</h3>
//               <p className="text-sm text-indigo-600">{exp.company}, {exp.location}</p>
//               <p className="text-xs text-gray-500 mb-1">{exp.startDate} – {exp.endDate}</p>
//               <ul className="list-disc list-inside space-y-1">
//                 {exp.responsibilities.map((item, idx) => <li key={idx}>{item}</li>)}
//               </ul>
//             </div>
//           ))}
//         </Section>
//       )}
//       {education?.length > 0 && (
//         <Section title="Education" icon={GraduationCap}>
//           {education.map(edu => (
//             <div key={edu.id} className="mb-4">
//               <h3 className="text-md font-semibold text-gray-900">{edu.degree}</h3>
//               <p className="text-sm text-indigo-600">{edu.institution}, {edu.location}</p>
//               <p className="text-xs text-gray-500 mb-1">{edu.graduationDate}</p>
//               <p>{edu.details}</p>
//             </div>
//           ))}
//         </Section>
//       )}
//       {projects?.length > 0 && (
//         <Section title="Projects" icon={Lightbulb}>
//           {projects.map(proj => (
//             <div key={proj.id} className="mb-4">
//               <h3 className="text-md font-semibold text-gray-900">{proj.name}</h3>
//               <a href={`https://${proj.link}`} className="text-indigo-500 text-sm hover:underline">{proj.link}</a>
//               <p className="text-sm my-1">{proj.description}</p>
//               <p className="text-xs text-gray-600"><em>Technologies: {proj.technologies.join(', ')}</em></p>
//             </div>
//           ))}
//         </Section>
//       )}
//       {skills?.length > 0 && (
//         <Section title="Skills" icon={Sparkles}>
//           <div className="flex flex-wrap">
//             {skills.map((skill, i) => <Pill key={i} text={skill} />)}
//           </div>
//         </Section>
//       )}
//     </div>
//   );
// });

// export default Template1;
