import Image from 'next/image';

export default function About() {
  const skills = {
    frontend: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML/CSS'],
    backend: ['Node.js', 'Express', 'Python', 'PostgreSQL', 'MongoDB'],
    tools: ['Git', 'Docker', 'AWS', 'Figma', 'Jest'],
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">About Me</h1>
      
      <div className="grid md:grid-cols-2 gap-12 mb-12">
        {/* About Text */}
        <div>
          <p className="text-lg text-gray-600 mb-6">
            Hello! I'm Oussama, a passionate full-stack developer with over 3 years of experience 
            creating digital solutions that make a difference. I love turning complex problems 
            into simple, beautiful designs.
          </p>
          <p className="text-lg text-gray-600 mb-6">
            My journey in web development started when I built my first website in college. 
            Since then, I've worked with various technologies and frameworks, always staying 
            up-to-date with the latest trends and best practices.
          </p>
          <p className="text-lg text-gray-600">
            When I'm not coding, you can find me hiking, reading tech blogs, or contributing 
            to open-source projects.
          </p>
        </div>

        {/* Profile Image */}
        <div className="relative">
          <div className="w-full h-80 relative rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="/images/profile/about-profile.jpg"
              alt="About Me - Working at desk"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>

      {/* Skills Section */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Skills & Technologies</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="text-center">
              <h3 className="text-xl font-semibold text-gray-800 mb-4 capitalize">
                {category}
              </h3>
              <div className="space-y-2">
                {items.map((skill) => (
                  <div
                    key={skill}
                    className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg font-medium"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Experience Timeline */}
      <div className="mt-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Experience</h2>
        <div className="space-y-8">
          {[
            {
              title: 'Senior Frontend Developer',
              company: 'Tech Corp',
              period: '2022 - Present',
              description: 'Leading frontend development for multiple client projects using React and Next.js.'
            },
            {
              title: 'Full Stack Developer',
              company: 'Startup Inc',
              period: '2021 - 2022',
              description: 'Developed and maintained web applications using MERN stack.'
            },
            {
              title: 'Junior Developer',
              company: 'Web Agency',
              period: '2020 - 2021',
              description: 'Started my professional journey building responsive websites and web applications.'
            }
          ].map((job, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold text-gray-800">{job.title}</h3>
              <div className="flex justify-between items-center mb-2">
                <span className="text-blue-600 font-medium">{job.company}</span>
                <span className="text-gray-500 text-sm">{job.period}</span>
              </div>
              <p className="text-gray-600">{job.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}