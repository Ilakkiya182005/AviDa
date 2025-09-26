import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function AppliedJobs() {
  const location = useLocation();
  const navigate = useNavigate();
  const jobs = location.state?.jobs || [];

  const appliedJobs = jobs.filter((job) => job.applied);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#12062E] to-[#862D86] text-white flex flex-col items-center px-6 py-10">
      <motion.h1
        className="text-3xl md:text-4xl font-bold mb-6 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Application Summary
      </motion.h1>

      <motion.p
        className="mb-6 text-lg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        You have successfully applied for <span className="font-bold">{appliedJobs.length}</span> jobs!
      </motion.p>

      <motion.div
        className="w-full max-w-3xl bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-lg overflow-hidden"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <table className="w-full text-left">
          <thead className="bg-white/20 text-white">
            <tr>
              <th className="px-6 py-3">Role</th>
              <th className="px-6 py-3">Company</th>
              <th className="px-6 py-3">CTC</th>
              <th className="px-6 py-3">Type</th>
            </tr>
          </thead>
          <tbody>
            {appliedJobs.map((job) => (
              <tr key={job.id} className="border-b border-white/10">
                <td className="px-6 py-4">{job.role}</td>
                <td className="px-6 py-4">{job.company}</td>
                <td className="px-6 py-4">{job.ctc}</td>
                <td className="px-6 py-4">{job.type}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      {/* Back Button */}
      <motion.button
        onClick={() => navigate("/disabled-dashboard")}
        className="mt-8 px-8 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-full font-semibold shadow-md transition"
      >
        Back to Scribe Dashboard
      </motion.button>
    </div>
  );
}