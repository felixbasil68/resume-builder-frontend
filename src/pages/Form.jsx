import React, { useState } from 'react'
import StepperForm from "../components/StepperForm"
import Preview from "../components/Preview"

function Form() {
  const [resumeData, setResumeData] = useState({
    professionalData: {
      name: "",
      jobTitle: "",
      location: "",
      email: "",
      phone: "",
      github: "",
      linkedin: "",
      portfolio: "",
    },
    educationData: {
      course: "",
      college: "",
      university: "",
      year: ""
    },
    experience: {
      jobRole: "",
      company: "",
      jobLocation: "",
      duration: ""
    },
    skill: [],
    summary: ""

  })
  const [isResumeAdded, setIsResumeAdded] = useState(false)
  const [resumeId, setResumeId] = useState("")
  console.log(isResumeAdded);
  console.log(resumeId)
  // for the update
  const updatePreview = (updatedData) => {
    setResumeData(updatedData);
  };


  return (
    <>
      {
        isResumeAdded ?
          <div className="container-fluid">
            <div className="row">
              <div className="col-2"></div>
              <div className="col-8">
                <Preview resumeId={resumeId} isResumeAdded={isResumeAdded} resumeData={resumeData} updatePreview={updatePreview} />
              </div>
              <div className="col-2"></div>
            </div></div>
          :
          <div className="container-fluid">
            <div className="row">
              <div className="col-6 p-5">
                <StepperForm setResumeData={setResumeData} resumeData={resumeData} setIsResumeAdded={setIsResumeAdded} setResumeId={setResumeId} />
              </div>
              <div className="col-6">
                <Preview resumeData={resumeData} />
              </div>
            </div>

          </div>
      }


    </>
  )
}

export default Form