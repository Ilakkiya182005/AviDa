import { useState } from "react";
import { motion } from "framer-motion";
import { Upload } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function JobApplicationForDisabled() {
  const [resume, setResume] = useState(null);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    setResume(e.target.files[0]);
  };

  const handleUpload = () => {
    if (!resume) {
      alert("Please select a file first.");
      return;
    }

    // Instead of API call, just navigate
    navigate("/eligible-jobs", { state: { resume } }); 
    // `state` lets you pass resume details to the next page if needed
  };

  return (
    <div className="min-h-screen font-sans bg-gradient-to-br from-[#12062E] to-[#862D86] text-white flex items-center justify-center px-6">
      <motion.div
        className="w-full max-w-lg bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-10 shadow-lg"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Heading */}
        <motion.h1
          className="text-3xl md:text-4xl font-bold text-center mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Job Application Portal
        </motion.h1>

        <motion.p
          className="text-center text-white/80 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          Upload your resume once and apply for multiple opportunities automatically.
        </motion.p>

        {/* Upload Section */}
        <motion.div
          className="flex flex-col items-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <label
            htmlFor="resume-upload"
            className="w-full cursor-pointer flex flex-col items-center justify-center border-2 border-dashed border-purple-300 rounded-xl p-8 bg-white/5 hover:bg-white/10 transition"
          >
            <Upload className="w-12 h-12 mb-3 text-purple-300" />
            <span className="text-lg font-medium">
              {resume ? resume.name : "Click to Upload Resume"}
            </span>
            <span className="text-sm text-white/60 mt-1">
              Supported: PDF, DOC, DOCX
            </span>
          </label>
          <input
            id="resume-upload"
            type="file"
            accept=".pdf,.doc,.docx"
            className="hidden"
            onChange={handleFileChange}
          />

          <button
            onClick={handleUpload}
            disabled={!resume}
            className={`px-6 py-3 rounded-full font-semibold transition-all shadow-md ${
              resume
                ? "bg-purple-500 hover:bg-purple-600 text-white"
                : "bg-gray-400 cursor-not-allowed text-gray-200"
            }`}
          >
            {resume ? "Upload Resume" : "Select a File First"}
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}