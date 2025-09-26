import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "@fontsource/outfit";

const RegisterDisabled = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    examName: "",
    examVenue: "",
    examSession: "",
    examDate: "",
    qualification_needed_for_volunteer: "",
    language_should_be_known_for_volunteer: "",
    gender: "Female",
  });

  const examSessions = ["Morning", "Afternoon", "Evening"];
  const qualifications = ["10th", "12th", "UG", "PG", "Diploma"];
  const languages = ["Tamil", "English", "Others"];

// inside useEffect
useEffect(() => {
  const storedExamData = localStorage.getItem("examData");
  if (storedExamData) {
    const parsedData = JSON.parse(storedExamData);

    // ✅ Parse OCR date "25-09-2025" → "2025-09-25"
    let formattedDate = "";
    if (parsedData.examDate) {
      const parts = parsedData.examDate.split(/[-/]/); // handles 25-09-2025 or 25/09/2025
      if (parts.length === 3) {
        // if OCR gives DD-MM-YYYY
        formattedDate = `${parts[2]}-${parts[1].padStart(2, "0")}-${parts[0].padStart(2, "0")}`;
      }
    }

    setFormData({
      examName: parsedData.examName || "",
      examVenue: parsedData.examVenue || "",
      examSession: parsedData.examSession || "",
      examDate: formattedDate,
      qualification_needed_for_volunteer:
        parsedData.qualification_needed_for_volunteer || "",
      language_should_be_known_for_volunteer:
        parsedData.language_should_be_known_for_volunteer || "",
      gender: parsedData.gender || "Female",
    });
  }
}, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData({ ...formData, [name]: files[0] });
  };

  const storedUserId = localStorage.getItem("userId");

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch("http://localhost:5001/register-exam", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ ...formData, userId: storedUserId }),
    })
      .then((response) => {
        if (response.ok) {
          toast.success("Exam registration is done!", {
            theme: "colored",
            position: "top-center",
            autoClose: 3000,
            hideProgressBar: true,
            style: { backgroundColor: "#862D86", color: "white" },
          });

          setTimeout(() => {
            navigate("/ready-to-match");
          }, 2000);
        } else {
          throw new Error("Failed to register exam.");
        }
      })
      .catch((error) => {
        console.error("Error submitting form:", error);
        alert("Failed to register exam.");
      });
  };

  return (
    <main
      className="flex justify-center items-center min-h-screen p-6 text-black"
      style={{ background: "linear-gradient(135deg, #12062E 0%, #862D86 100%)" }}
      role="main"
      aria-label="Exam Registration Section"
    >
      <ToastContainer />
      <div
        className="max-w-2xl w-full p-8 rounded-2xl shadow-xl border backdrop-blur-md bg-white/10 text-white"
        role="form"
        aria-labelledby="register-exam-heading"
      >
        <h2
          id="register-exam-heading"
          className="text-3xl font-bold text-center mb-6"
          tabIndex={0}
        >
          Register Exam Request
        </h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6">
          {/* Left Side */}
          <div>
            <label htmlFor="examName" className="block font-medium mb-2">
              Exam Name
            </label>
            <input
              type="text"
              id="examName"
              name="examName"
              className="w-full p-2 rounded-full bg-white backdrop-blur-md text-black"
              value={formData.examName}
              onChange={handleChange}
              required
            />

            <label htmlFor="examVenue" className="block font-medium mt-4 mb-2">
              Exam Venue
            </label>
            <input
              type="text"
              id="examVenue"
              name="examVenue"
              className="w-full p-2 rounded-full bg-white backdrop-blur-md text-black"
              value={formData.examVenue}
              onChange={handleChange}
              required
            />

            <label htmlFor="examDate" className="block font-medium mt-4 mb-2">
              Exam Date
            </label>
            <input
              type="date"
              id="examDate"
              name="examDate"
              className="w-full p-2 rounded-full bg-white backdrop-blur-md text-black"
              value={formData.examDate}
              onChange={handleChange}
              required
            />

          </div>

          {/* Right Side */}
          <div>
             <label htmlFor="examSession" className="block font-medium mt-4 mb-2">
              Exam Session
            </label>
            <input
              type="text"
              id="examSession"
              name="examSession"
              className="w-full p-2 rounded-full bg-white backdrop-blur-md text-black"
              value={formData.examSession}
              onChange={handleChange}
              required
            />
            <label htmlFor="language" className="block font-medium mb-2">
              Languages Required
            </label>
             <input
              type="text"
              id="language_should_be_known_for_volunteer"
              name="language_should_be_known_for_volunteer"
              className="w-full p-2 rounded-full bg-white backdrop-blur-md text-black"
              value={formData.language_should_be_known_for_volunteer}
              onChange={handleChange}
              required
            />
  

            <label htmlFor="qualification" className="block font-medium mt-4 mb-2">
              Qualification Needed
            </label>
       
             <input
              type="text"
              id="qualification"
              name="qualification_needed_for_volunteer"
              className="w-full p-2 rounded-full bg-white backdrop-blur-md text-black"
              value={formData.qualification_needed_for_volunteer}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-span-2 flex justify-center mt-4">
            <button
              type="submit"
              className="w-1/2 py-2 rounded-full text-black font-semibold transition-all hover:brightness-110"
              style={{
                background: "linear-gradient(135deg, #12062E 0%, #862D86 100%)",
              }}
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default RegisterDisabled;