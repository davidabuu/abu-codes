
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const experiences = [
  {
    role: "Lead Software Engineer",
    company: "Byteflow Technologies Limited — Nigeria · Hybrid",
    period: "Feb 2024 – Present",
    responsibilities: [
      "Architected and contributed to the development of a federal citizen complaint management and compliance platform, delivering server-rendered Next.js applications and supporting backend integrations.",
      "Engineered the SERVICOM Citizen Complaint Management Portal, implementing complaint submission, tracking, review, response approval, and resolution workflows across federal Ministries, Departments, and Agencies (MDAs).",
      "Implemented granular role-based access control (RBAC), administrative workflows, and audit-oriented functionality to strengthen platform security, accountability, and operational oversight.",
      "Developed responsive administrative dashboards using Next.js, React, TypeScript, and Tailwind CSS, enabling administrators to manage complaints, review responses, and monitor operational activities.",
      "Contributed to the development of a real estate fintech platform supporting resident onboarding, estate administration, service-charge management, and online dues collection.",
      "Integrated frontend applications with backend REST APIs to support payment workflows, reporting, operational dashboards, and improved data visibility."
    ],
    technologies: "C#, ASP.NET Core, .NET, SQL Server, Next.js, React, TypeScript, REST APIs, Tailwind CSS"
  },
  {
    role: "Software Engineer",
    company: "Stellus — Miami, FL · Remote",
    period: "Apr 2024 – Jun 2026",
    responsibilities: [
      "Engineered a consumer-facing Web3 decentralized application enabling users to deploy ERC-20 smart contracts and manage digital assets across multiple EVM-compatible blockchain networks.",
      "Implemented non-custodial wallet connectivity using MetaMask and WalletConnect, enabling secure wallet authentication and seamless blockchain interactions.",
      "Developed reusable frontend architecture and type-safe application components using Next.js, React, TypeScript, and Tailwind CSS.",
      "Integrated Ethers.js and blockchain APIs to interact with smart contracts, retrieve on-chain transaction information, and display blockchain activity through interactive dashboards.",
      "Collaborated with backend and smart contract engineers to integrate frontend functionality with blockchain infrastructure and multi-chain deployments.",
      "Improved application usability by simplifying complex blockchain operations through intuitive interfaces and streamlined wallet interaction workflows."
    ],
    technologies: "Next.js, React, TypeScript, Solidity, Ethers.js, MetaMask, WalletConnect, EVM, Tailwind CSS"
  },
  {
    role: "Senior Software Engineer",
    company: "EstateHub (Side Project)",
    period: "2026",
    responsibilities: [
      "Built a full-stack microservices platform that replaces spreadsheets and WhatsApp with a unified estate-management system for managers, residents, and admins — automating dues tracking, resident onboarding, and payment collection.",
      "Architected a .NET 8 microservices system using Clean Architecture, CQRS, and event-driven communication (MassTransit + RabbitMQ) with Paystack integration for idempotent webhook-based payments and automated email notifications.",
      "Deployed containerized services to Azure Container Apps behind a YARP API Gateway with centralized JWT authentication and rate limiting — giving estate managers real-time visibility into dues, payments, and resident activity."
    ]
  },
  {
    role: "Frontend Web Developer",
    company: "NITDA — Nigeria",
    period: "Jan 2024 – Oct 2024 (10 months)",
    responsibilities: [
      "Built a responsive job application portal using React and Tailwind CSS with full user authentication and role-based access.",
      "Implemented core features allowing users to register, log in, and apply for roles, with an admin panel for verification and approvals.",
      "Managed application state efficiently with Redux Toolkit, ensuring smooth UX across all devices."
    ]
  },
  {
    role: "Frontend Web Developer",
    company: "Chainlink Hackathon",
    period: "Oct 2022 – Dec 2022 (3 months)",
    responsibilities: [
      "Participated in a Chainlink hackathon as a front-end Web3 developer, leveraging expertise in React (Next.js), TypeScript, and Ethers.js.",
      "Implemented Web3 integration using Ethers.js to connect the frontend with the Ethereum network, enabling seamless interaction with smart contract functionalities.",
      "Collaborated with a cross-functional team to align frontend development with smart contract logic and backend functionality."
    ]
  },
  {
    role: "Frontend Web Developer",
    company: "3reen",
    period: "Mar 2021 – Jun 2022 (1 yr 4 months)",
    responsibilities: [
      "Collaborated with an Agile team to design, develop, test, and deploy a full-featured e-commerce platform supporting buying, selling, and vendor operations.",
      "Built and optimized responsive UI components for product listings, cart, checkout, and vendor dashboards, ensuring seamless user experience across devices.",
      "Handled state management with Redux Toolkit and maintained clear documentation for all changes, aiding future development and debugging efforts."
    ]
  }
];

const Experience = ({ darkMode }) => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <section id="experience" className="py-20 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            <span className="relative inline-block">
              Work Experience
              <span
                className={`absolute translate-y-1.5 bottom-0 left-0 w-full h-1 ${
                  darkMode ? 'bg-orange-500' : 'bg-orange-400'
                } rounded-full`}
              ></span>
            </span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 150}
              className={`relative pl-8 pt-2 pb-6 ${
                darkMode ? 'bg-gray-800' : 'bg-gray-100'
              } rounded-xl shadow-lg`}
            >
              <div
                className={`absolute left-0 top-0 h-full w-1 ${
                  darkMode ? 'bg-orange-500' : 'bg-orange-400'
                } rounded-l-lg`}
              ></div>

              <div className="px-6 py-4">
                <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4">
                  <h3 className="text-xl font-bold">{exp.role}</h3>

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      darkMode
                        ? 'bg-gray-700 text-orange-400'
                        : 'bg-gray-200 text-orange-600'
                    }`}
                  >
                    {exp.company}
                  </span>
                </div>

                <p
                  className={`mb-4 text-sm ${
                    darkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}
                >
                  {exp.period}
                </p>

                <ul className="space-y-3 text-sm leading-relaxed">
                  {exp.responsibilities.map((item, i) => (
                    <li key={i} className="flex items-start">
                      <span
                        className={`inline-block w-2 h-2 rounded-full mt-2 mr-2 shrink-0 ${
                          darkMode ? 'bg-orange-500' : 'bg-orange-400'
                        }`}
                      ></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {exp.technologies && (
                  <div className="mt-5 pt-4 border-t border-gray-600/30">
                    <p className="text-sm leading-relaxed">
                      <span className="font-semibold text-orange-500">
                        Technologies:
                      </span>{' '}
                      <span
                        className={
                          darkMode ? 'text-gray-300' : 'text-gray-600'
                        }
                      >
                        {exp.technologies}
                      </span>
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
