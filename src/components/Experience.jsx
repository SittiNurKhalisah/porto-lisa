import experiences from "../data/ExperienceData";

const Experience = () => {
   return (
      <div className="container font-inria py-20" id="experience">
         <h1 className="relative-effect text-4xl font-bold mb-10">
            EXPERIENCE
         </h1>
         <div className="max-w-4xl">
            {experiences.map((exp, index) => (
               <div key={index} className="mb-10">
                  <h3 className="text-2xl font-bold text-gray-900">{exp.role}</h3>
                  <div className="text-gray-600 mt-1 mb-4 text-base flex flex-wrap items-center gap-x-2 gap-y-1">
                     <span className="font-semibold text-gray-800">{exp.company}</span>
                     {exp.employmentType && (
                        <>
                           <span className="text-gray-400">•</span>
                           <span>{exp.employmentType}</span>
                        </>
                     )}
                     {exp.period && (
                        <>
                           <span className="text-gray-400">•</span>
                           <span>{exp.period}</span>
                        </>
                     )}
                     {exp.location && (
                        <>
                           <span className="text-gray-400">•</span>
                           <span className="text-gray-500">{exp.location}</span>
                        </>
                     )}
                  </div>
                  {Array.isArray(exp.description) ? (
                     <ul className="list-disc list-outside ml-4 space-y-2 text-gray-700 leading-relaxed text-base md:text-lg">
                        {exp.description.map((item, i) => (
                           <li key={i}>{item}</li>
                        ))}
                     </ul>
                  ) : (
                     <p className="text-gray-700 leading-relaxed text-base md:text-lg">{exp.description}</p>
                  )}
               </div>
            ))}
         </div>
      </div>
   );
};

export default Experience;