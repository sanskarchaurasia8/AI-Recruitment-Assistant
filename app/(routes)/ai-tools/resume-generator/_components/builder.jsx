"use client";

import React, { createContext, useState } from "react";
import Meta from "../_components/meta/Meta";
import FormCloseOpenBtn from "../_components/FormCloseOpenBtn";
import Preview from "../_components/preview/ui/Preview";
import DefaultResumeData from "../_components/utility/DefaultResumeData";
import dynamic from "next/dynamic";
import Form from "../_components/form/ui/Form";

const ResumeContext = createContext(DefaultResumeData);

// Disable SSR for printing
const Print = dynamic(() => import("../_components/utility/WinPrint"), {
  ssr: false,
});

export default function Builder() {
  const [resumeData, setResumeData] = useState(DefaultResumeData);
  const [formClose, setFormClose] = useState(false);

  // Upload profile picture
  const handleProfilePicture = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setResumeData({
        ...resumeData,
        profilePicture: event.target?.result,
      });
    };
    reader.readAsDataURL(file);
  };

  // Update resume fields
  const handleChange = (e) => {
    setResumeData({
      ...resumeData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <ResumeContext.Provider
      value={{
        resumeData,
        setResumeData,
        handleProfilePicture,
        handleChange,
      }}
    >
      <Meta
        title="ATSResume | Get hired with an ATS-optimized resume"
        description="ATSResume helps job seekers create professional, ATS-friendly resumes using modern optimization."
      />

      {/* ---------------- SCREEN LAYOUT ---------------- */}
      <div className="flex flex-col md:flex-row gap-4 max-w-7xl mx-auto h-screen">

        {/* LEFT — Form (40%) */}
        {!formClose && (
          <div className="exclude-print w-full md:w-[40%] md:min-w-[350px] md:h-screen md:overflow-y-auto">
            <Form />
          </div>
        )}

        {/* RIGHT — Preview (60%) */}
        <div className="flex-1 md:w-[60%] overflow-y-auto preview">
          <Preview />
        </div>
      </div>

      {/* PRINT ONLY — Full A4 Preview */}
      <div className="print-only">
        <Preview />
      </div>

      <FormCloseOpenBtn formClose={formClose} setFormClose={setFormClose} />
      <Print />
    </ResumeContext.Provider>
  );
}

export { ResumeContext };
