import ArrowIcon from "assets/IconComponents/ArrowIcon";
import ArrowRight from "assets/IconComponents/ArrowRight";
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const ViewPDF = () => {
    const navigate = useNavigate()
  const location = useLocation();
  const { state } = location;
  const file = state?.file;

  // Fallback UI when no file is provided
  if (!file) {
    return (
      <div className="text-center mt-10">
        <h2 className="text-lg font-bold">No PDF file provided</h2>
        <p className="text-gray-600">
          Please navigate back and select a resource to view the PDF.
        </p>
      </div>
    );
  }

  // Adjust the iframe src URL to disable options like toolbar and navigation pane
  const pdfUrl = `${file}#toolbar=0&navpanes=0&scrollbar=0`;

  return (
    <div className="pdf-viewer-container bg-transparent">

        <div onClick={() => navigate(-1)} className="flex justify-self-start items-center gap-2 mb-4 cursor-pointer">
            <div className="rotate-180">
            <ArrowRight color="black" />
            </div>
            <span className="text-xl">Back</span>
        </div>
      <iframe
        src={pdfUrl}
        width="100%"
        height="900vh"
        style={{ backgroundColor: "transparent", border: "none" }}
        title="PDF Viewer"
      />
    </div>
  );
};

export default ViewPDF;
