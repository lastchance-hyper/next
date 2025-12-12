import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex items-center">
      <div className="max-w-4xl mx-auto text-center">
        {/* Hero Section */}
        <div className="mb-12">
          <div className="w-32 h-32 mx-auto mb-6 relative rounded-full overflow-hidden border-4 border-white shadow-lg">
            <Image
              src="/images/profile/profile.jpg"
              alt="Your Name - Profile Picture"
              width={128}
              height={128}
              className="object-cover"
              priority
            />
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Oussama Brinsi
          </h1>
          <p className="text-xl text-gray-600 mb-6">
            Full Stack Developer & UI/UX Enthusiast
          </p>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-8">
            I create beautiful, functional web applications using modern technologies 
            like Next.js, React, TypeScript, and Tailwind CSS.
          </p>
        </div>

        {/* Rest of your home page content remains the same */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'Node.js', 'MongoDB', 'PostgreSQL', 'AWS'].map((skill) => (
            <div
              key={skill}
              className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow"
            >
              <span className="text-gray-700 font-medium">{skill}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/projects"
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            View My Work
          </Link>
          <Link
            href="/contact"
            className="border border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
          >
            Get In Touch
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-gray-200">
          <div>
            <div className="text-3xl font-bold text-blue-600">20+</div>
            <div className="text-gray-500">Projects</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-blue-600">3+</div>
            <div className="text-gray-500">Years Experience</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-blue-600">15+</div>
            <div className="text-gray-500">Happy Clients</div>
          </div>
        </div>
      </div>
    </div>
  );
}