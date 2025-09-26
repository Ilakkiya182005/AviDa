import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function JobListForDisabled() {
  const [jobs, setJobs] = useState([
    { id: 1, role: "Frontend Developer", company: "TCS", ctc: "6 LPA", type: "Full-Time", link: "https://www.tcs.com", applied: false },
    { id: 2, role: "Backend Engineer", company: "Infosys", ctc: "7 LPA", type: "Full-Time", link: "https://www.infosys.com", applied: false },
    { id: 3, role: "UI/UX Designer", company: "Wipro", ctc: "5 LPA", type: "Part-Time", link: "https://www.wipro.com", applied: false },
    { id: 4, role: "Data Analyst", company: "HCL", ctc: "8 LPA", type: "Full-Time", link: "https://www.hcltech.com", applied: false },
  ]);

  const navigate = useNavigate();

  // Apply for one job
  const handleApply = (id) => {
    setJobs((prev) =>
      prev.map((job) =>
        job.id === id ? { ...job, applied: true } : job
      )
    );
  };

  // Auto Apply with 5s delay + Redirect
  const handleAutoApply = () => {
    setTimeout(() => {
      const updatedJobs = jobs.map((job) => ({ ...job, applied: true }));
      setJobs(updatedJobs);

      navigate("/applied-summary", {
        state: { jobs: updatedJobs },
      });
    }, 5000); // wait 5 seconds before applying
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#12062E] to-[#862D86] text-white flex flex-col items-center px-6 py-10">
      <motion.h1
        className="text-3xl md:text-4xl font-bold mb-8 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Eligible Job Opportunities
      </motion.h1>

      {/* Jobs Table */}
      <motion.div
        className="w-full max-w-5xl bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-lg overflow-hidden"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <table className="w-full text-left">
          <thead className="bg-white/20 text-white">
            <tr>
              <th className="px-6 py-3">Role</th>
              <th className="px-6 py-3">Company</th>
              <th className="px-6 py-3">CTC</th>
              <th className="px-6 py-3">Type</th>
              <th className="px-6 py-3">Link</th>
              <th className="px-6 py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id} className="border-b border-white/10">
                <td className="px-6 py-4">{job.role}</td>
                <td className="px-6 py-4">{job.company}</td>
                <td className="px-6 py-4">{job.ctc}</td>
                <td className="px-6 py-4">{job.type}</td>
                <td className="px-6 py-4">
                  <a
                    href={job.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-full text-white text-sm"
                  >
                    Visit
                  </a>
                </td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => handleApply(job.id)}
                    disabled={job.applied}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                      job.applied
                        ? "bg-green-500 text-white cursor-default"
                        : "bg-purple-500 hover:bg-purple-600 text-white"
                    }`}
                  >
                    {job.applied ? "Applied" : "Apply"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      {/* Auto Apply Button */}
      <motion.button
        onClick={handleAutoApply}
        className="mt-8 px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-semibold shadow-md hover:scale-105 transition"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        Auto Apply All Jobs (Wait 5s)
      </motion.button>
    </div>
  );
}