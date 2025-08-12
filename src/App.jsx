import './index.css';

export default function App() {
  return (
    <div className="bg-[#232323] font-lato text-cv-primary p-0 min-h-screen">
      <div 
     className="max-w-[850px] mx-auto bg-white p-3 sm:p-6 pt-8 sm:pt-16 mt-0 mb-4 sm:mb-8 flex flex-col w-full min-h-[calc(100vh-2rem)] flex-grow overflow-y-auto"
     style={{ 
          height: typeof window !== 'undefined' && window.innerWidth > 850 ? '1122.67px' : 'auto' 
        }}
      >
        {/* Header */}
        <div className="mb-4">
          <h1 className="font-now font-bold text-2xl sm:text-4xl uppercase">
            YUBRAJ BHANDARI
          </h1>
          <div className="w-full border-b-2 border-black mt-2 sm:mt-4"></div>
        </div>

        <div className="flex flex-col lg:flex-row gap-3 sm:gap-6 items-start">
          {/* Left part */}
          <div className="w-full lg:w-[32%] flex flex-col">
            <div>
              {/* Contact */}
              <div className="mb-6">
                <h2 className="font-now font-bold text-sm sm:text-base text-cv-primary py-2 mb-3 sm:mb-5 tracking-wide border-b-2 border-cv-primary w-full uppercase">
                  CONTACT
                </h2>
                <div className="space-y-3 sm:space-y-4 font-lato">
                  <div className="flex items-center gap-2 text-sm sm:text-[15px]">
                    <i className="fas fa-phone text-base sm:text-lg"></i>
                    <span>9869331963</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm sm:text-[15px]">
                    <i className="fas fa-envelope text-base sm:text-lg"></i>
                    <span className="break-all">uvrajbhandari1@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm sm:text-[15px]">
                    <i className="fas fa-map-marker-alt text-base sm:text-lg"></i>
                    <span>Balkumari-Lalitpur</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm sm:text-[15px]">
                    <i className="fas fa-globe text-base sm:text-lg mt-0.5"></i>
                    <a href="https://www.yubrajbhandari1.com.np/" className="underline text-black break-all">
                      https://www.yubrajbhandari1.com.np/
                    </a>
                  </div>
                  <div className="flex items-start gap-2 text-sm sm:text-[15px]">
                    <span className="w-3 sm:w-4"></span>
                    <a href="https://github.com/Yubraj-Bhandari" className="underline text-black break-all">
                      https://github.com/Yubraj-Bhandari
                    </a>
                  </div>
                </div>
              </div>

              {/* Skills */}
              <div>
                <h2 className="font-now font-bold text-sm sm:text-lg text-cv-primary tracking-wide border-b-2 border-cv-primary w-full uppercase">
                  SKILLS
                </h2>
                <ul className="font-lato list-disc pl-6 sm:pl-10 py-3 sm:py-4 mb-4 sm:mb-6 text-cv-primary space-y-2 sm:space-y-3 text-sm sm:text-[15px] leading-snug">
                  <li>HTML & CSS</li>
                  <li>Tailwind CSS</li>
                  <li>JavaScript</li>
                  <li>React</li>
                  <li>Angular</li>
                  <li>Express</li>
                  <li>Node.js</li>
                  <li>Postman</li>
                  <li>SQL</li>
                  <li>AWS</li>
                  <li>Python</li>
                  <li>OpenCV</li>
                  <li>NumPy</li>
                  <li>Scikit-learn</li>
                </ul>
              </div>
            </div>

            {/* Certification */}
            <div className="mt-auto">
              <h2 className="font-now font-bold text-sm sm:text-lg text-cv-primary py-1 mb-1 tracking-wide border-cv-primary w-full uppercase">
                CERTIFICATION
              </h2>
              <div className="space-y-2 pl-2">
                <div className="font-lato text-cv-primary underline text-sm sm:text-[15px]">
                  <a href="#" className="underline">AWS Academy Graduate</a>
                </div>
                <div className="font-lato text-cv-primary underline text-sm sm:text-[15px]">
                  <a href="#" className="underline">- AWS Academy Cloud Foundations</a>
                </div>
              </div>
            </div>
          </div>

          <div className="hidden lg:flex lg:mx-4 flex-col items-center">
            {/* 1st icon */}
            <div className="separator-badge"><i className="fas fa-user"></i></div>
            {/* line 1 */}
            <div style={{width: '1px', backgroundColor: '#323b4c', marginTop: '0px', marginBottom: '18px', height: '80px'}}></div>

            {/* 2nd icon */}
            <div className="separator-badge"><i className="fas fa-briefcase"></i></div>
            {/* line 2 */}
            <div style={{width: '1px', backgroundColor: '#323b4c', marginTop: '0px', marginBottom: '18px', height: '550px'}}></div>

            {/* 3rd icon */}
            <div className="separator-badge"><i className="fas fa-graduation-cap"></i></div>
            {/* line 3 */}
            <div style={{width: '1px', backgroundColor: '#323b4c', marginTop: '0px', height: '130px'}}></div>
          </div>

          {/* Right side */}
          <div className="w-full lg:w-[68%] flex flex-col">
            <div>
              {/* Profile */}
              <h2 className="font-now font-bold text-sm sm:text-base text-cv-primary py-2 mb-1 tracking-wide border-b-2 border-cv-primary w-full uppercase">
                PROFILE
              </h2>
              <p className="font-lato text-cv-primary text-sm sm:text-[15px] leading-relaxed mt-2 indent-2 sm:indent-4">
                Recently graduated Computer Engineering student with a strong foundation in web development and machine learning. Eager to apply technical skills and contribute to real-world projects.
              </p>

              {/* Projects */}
              <h2 className="font-now font-bold text-sm sm:text-base text-cv-primary py-2 mb-1 tracking-wide border-b-2 border-cv-primary w-full uppercase">
                PROJECTS
              </h2>
              <div className="space-y-2">
                <div>
                  <h3 className="font-aileron font-bold text-sm sm:text-[15px] text-cv-primary mb-1">
                    Football Match Analysis Using YOLOv8 Model
                  </h3>
                  <p className="font-lato text-cv-primary text-sm sm:text-[15px] leading-tight">
                    Football match analysis using YOLOv8 applies real-time object detection for generating analysis. Its speed and accuracy help detect fast-moving objects across frames, enabling extraction of tactical data like player positions, ball paths, and formations.
                  </p>
                </div>
                <div>
                  <h3 className="font-aileron font-bold text-sm sm:text-[15px] text-cv-primary mb-1">
                    Crop Recommendation System using Naive Bayes algorithm
                  </h3>
                  <p className="font-lato text-cv-primary text-sm sm:text-[15px] leading-tight">
                    Crop recommendation system that assists users to select the most suitable crop for their specific area based on soil and climatic properties.
                  </p>
                </div>
                <div>
                  <h3 className="font-aileron font-bold text-sm sm:text-[15px] text-cv-primary mb-1">
                    Blog Platform using React
                  </h3>
                  <p className="font-lato text-cv-primary text-sm sm:text-[15px] leading-tight">
                    Developed a full-stack blog application enabling users to register, login, create, edit, and delete blog posts with rich text and image uploads. Used Appwrite as backend service. Implemented state management using Redux and made the platform responsive using Tailwind CSS.
                  </p>
                </div>
                <div>
                  <h3 className="font-aileron font-bold text-sm sm:text-[15px] text-cv-primary mb-1">
                    MERN Employee Management System
                  </h3>
                  <p className="font-lato text-cv-primary text-sm sm:text-[15px] leading-tight">
                    A full stack MERN Employee Management System having features like secure JWT based authentication, role-based dashboards for admins and employees. Has RESTful APIs for task management, user management, and profile editing. Has modern responsive UI built using Tailwind CSS.
                  </p>
                </div>
                <div>
                  <h3 className="font-aileron font-bold text-sm sm:text-[15px] text-cv-primary mb-1">
                    MEAN Ecommerce App
                  </h3>
                  <p className="font-lato text-cv-primary text-sm sm:text-[15px] leading-tight">
                    A MEAN stack eCommerce project uses MongoDB, Express.js, Angular, and Node.js to build a full-stack online shopping platform. The backend manages authentication, products, orders, and APIs. Features like Cart management, user checkout, API integration, and scalable web app design is also added.
                  </p>
                </div>
              </div>
            </div>

            {/* Education */}
            <div className="mt-4">
              <h2 className="font-now font-bold text-sm sm:text-base text-cv-primary py-1 mb-1 tracking-wide border-b border-cv-primary w-full uppercase">
                EDUCATION
              </h2>
              <div className="space-y-1">
                <div>
                  <h3 className="font-aileron font-bold text-sm sm:text-[15px] text-cv-primary mb-1 uppercase">
                    Bachelors in Computer Engineering
                  </h3>
                  <p className="font-aileron text-cv-primary text-sm sm:text-[15px] leading-tight">
                    Kathford Intl. College of Engineering and Management
                  </p>
                </div>
                <div>
                  <h3 className="font-aileron font-bold text-sm sm:text-[15px] text-cv-primary mb-1 uppercase">
                    +2
                  </h3>
                  <p className="font-aileron text-cv-primary text-sm sm:text-[15px] leading-tight">
                    Pokhara Secondary School
                  </p>
                </div>
                <div>
                  <h3 className="font-aileron font-bold text-sm sm:text-[15px] text-cv-primary mb-1 uppercase">
                    SEE
                  </h3>
                  <p className="font-aileron text-cv-primary text-sm sm:text-[15px] leading-tight">
                    Pragati English Boarding School
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}