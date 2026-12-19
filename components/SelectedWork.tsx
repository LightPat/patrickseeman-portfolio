import CaseStudyCard from "./CaseStudyCard";

export default function SelectedWork() {
  return (
    <section id="work" className="max-w-4xl mx-auto px-6 py-16">
      <h2 className="text-2xl font-semibold tracking-tight">Selected Work</h2>

      <div className="mt-8 space-y-8">
        <CaseStudyCard
          title="Case Finding Automation"
          subtitle="Rules-based NLP · Pathology reports · Cleveland Clinic (Taussig Cancer Institute)"
          problem="Tumor registry and CAS teams spent significant time manually reviewing pathology reports to determine whether a case was abstractable under state guidelines and to associate site/primary information with EPIC records."
          built="A production rules-based NLP pipeline that classifies pathology reports as abstractable and extracts site/primary associations. The system handles common real-world variation (misspellings, capitalization, punctuation, and pre-/post-negation logic)."
          results={[
            "97.4% accuracy classifying reports as abstractable across 125,000 pathology reports.",
            "92.2% accuracy associating site/primary information relative to EPIC.",
          ]}
          stack="Python, rules-based NLP, production data pipelines, Epic data."
        />

        <CaseStudyCard
          title="OCR Pipeline for Pathology Reports"
          subtitle="Optical character recognition · Custom preprocessing · Quality metrics · Cleveland Clinic"
          problem="Many pathology reports existed only as images in OnBase and were not already transcribed into EPIC, requiring manual transcription before any structured extraction or NLP could run."
          built="An OCR pipeline that extracts text from pathology report images using custom preprocessing techniques and a suite of quality metrics I defined (character accuracy, word accuracy, and length-adjusted word accuracy). The output was designed to feed downstream NLP for structured extraction into EPIC."
          results={[
            "Reached approximately 86% word accuracy on the evaluated image sets after iterative preprocessing improvements and dataset expansion (higher on smaller samples; tracked with the defined metrics to distinguish document quality issues from extraction errors).",
            "Processed large volumes of images and supplied text for subsequent clinical NLP steps, removing the need for full manual transcription of many reports.",
          ]}
          stack="Python, OCR with custom preprocessing, OnBase image extraction, production pipelines, quality metrics."
        />

        <CaseStudyCard
          title="Chair Level Scheduling Automation"
          subtitle="Python application · Cancer infusion scheduling · Cleveland Clinic (Taussig)"
          compact
          built="A Python application that generates optimal daily treatment grids for cancer infusion based on nurse staffing, pharmacy compounding capacity, chair availability, hours of operation, and other operational constraints."
          impact="Replaced multi-day manual scheduling-grid work by operations analysts with near-instant generation of multiple optimized versions. The core logic was completed and documented; the grids were handed off for entry into Epic while further operational integration was explored."
          stack="Python, operational constraints modeling, documentation."
        />
      </div>
    </section>
  );
}
