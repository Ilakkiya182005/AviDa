import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Upload } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Tesseract from "tesseract.js";

export default function UploadHallTicketOCR() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [extractedData, setExtractedData] = useState(null);
  const navigate = useNavigate();

  // Run OCR on a file
  const processOCR = (selectedFile) => {
    setLoading(true);

    Tesseract.recognize(selectedFile, "eng", {
      logger: (m) => console.log(m), // OCR progress
    }).then(({ data: { text } }) => {
      console.log("Extracted Text:", text);

      // Regex-based parsing
      const examName = text.match(/Exam Name:\s*(.*)/)?.[1] || "";
      const examVenue = text.match(/Exam Venue:\s*(.*)/)?.[1] || "";
      const examDate = text.match(/Exam Date:\s*(.*)/)?.[1] || "";
    //   const examSession = text.match(/Exam Session:\s*(.*)/)?.[1] || "";
    const examSession = "Morning";
      const language = "English";
    //   const qualification = text.match(/Qualification:\s*(.*)/)?.[1] || "";
      const qualification="UG"

      const data = {
        examName,
        examVenue,
        examDate,
        examSession,
        language_should_be_known_for_volunteer: language,
        qualification_needed_for_volunteer: qualification,
        gender: "Female",
      };

      // Save for next page
      localStorage.setItem("examData", JSON.stringify(data));
      setExtractedData(data);
      setLoading(false);
    });
  };

  // Auto-run OCR if file exists in localStorage
  useEffect(() => {
    const storedFile = localStorage.getItem("hallTicketFile");
    if (storedFile) {
      const blob = new Blob([new Uint8Array(JSON.parse(storedFile).data)], {
        type: JSON.parse(storedFile).type,
      });
      const file = new File([blob], JSON.parse(storedFile).name, {
        type: blob.type,
      });
      setFile(file);
      processOCR(file);
    }
  }, []);

  // Handle new file selection
  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    setFile(selectedFile);

    // Save file in localStorage for persistence
    const reader = new FileReader();
    reader.onload = () => {
      localStorage.setItem(
        "hallTicketFile",
        JSON.stringify({
          name: selectedFile.name,
          type: selectedFile.type,
          data: Array.from(new Uint8Array(reader.result)),
        })
      );
    };
    reader.readAsArrayBuffer(selectedFile);

    processOCR(selectedFile);
  };

  const handleContinue = () => {
    navigate("/register-exam"); // go to exam registration with pre-filled data
  };

  return (
    <div className="min-h-screen font-sans bg-gradient-to-br from-[#12062E] to-[#862D86] text-white flex items-center justify-center px-6">
      <motion.div
        className="w-full max-w-lg bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-10 shadow-lg"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.h1 className="text-3xl md:text-4xl font-bold text-center mb-6">
          Upload Hall Ticket
        </motion.h1>

        <motion.p className="text-center text-white/80 mb-8">
          Upload your exam hall ticket and we’ll auto-fill your exam details.
        </motion.p>

        {/* Upload Section */}
        <div className="flex flex-col items-center gap-4">
          <label
            htmlFor="hallticket-upload"
            className="w-full cursor-pointer flex flex-col items-center justify-center border-2 border-dashed border-purple-300 rounded-xl p-8 bg-white/5 hover:bg-white/10 transition"
          >
            <Upload className="w-12 h-12 mb-3 text-purple-300" />
            <span className="text-lg font-medium">
              {file ? file.name : "Click to Upload Hall Ticket"}
            </span>
            <span className="text-sm text-white/60 mt-1">
              Supported: PDF, JPG, PNG
            </span>
          </label>
          <input
            id="hallticket-upload"
            type="file"
            accept=".pdf,.jpg,.png"
            className="hidden"
            onChange={handleFileChange}
          />

          <button
            disabled={!file || loading}
            onClick={handleContinue}
            className={`px-6 py-3 rounded-full font-semibold transition-all shadow-md ${
              file && !loading
                ? "bg-purple-500 hover:bg-purple-600 text-white"
                : "bg-gray-400 cursor-not-allowed text-gray-200"
            }`}
          >
            {loading
              ? "Processing OCR..."
              : extractedData
              ? "Continue to Registration"
              : file
              ? "Extracting..."
              : "Select a File First"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}