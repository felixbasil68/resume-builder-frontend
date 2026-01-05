import Divider from '@mui/material/Divider';
import Edit from './Edit';
import { FaDownload } from "react-icons/fa6";
import { MdHistory } from "react-icons/md";
import React from 'react'
import { Link } from 'react-router-dom';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

function preview({ resumeData, isResumeAdded, resumeId, updatePreview }) {
  // console.log(resumeData)
  const downloadPDF = async () => {
  const input = document.getElementById("result") // to get the id
  const canvas = await html2canvas(input, { scale: 2 }) // convert the selected html to canvas (screenshot)
  const imgData = canvas.toDataURL("image/png") // convert canvas into image url

  // pdf
  const pdf = new jsPDF("p", "mm", "a4")
  const pdfWidth = pdf.internal.pageSize.getWidth()
  const pdfHeight = (canvas.height * pdfWidth) / canvas.width
  pdf.addImage(imgData, "png", 0, 0, pdfWidth, pdfHeight)
  pdf.save("resume.pdf")
}

  return (
    <>
      <div  className='m-3 p-3'>
        <div className='d-flex justify-content-end gap-5 m-3'>
          {isResumeAdded &&

            <>
               {/* new preview */}
              <Edit
                resumeId={resumeId}
                updatePreview={updatePreview}
              />

              <button onClick={downloadPDF} className='btn btn-primary'><FaDownload /></button>
            </>
          }
          <Link to={"/history"}><button className='btn btn-primary'><MdHistory /></button></Link>
          <Link to={"/"}> <button className='btn btn-primary'>Back</button></Link>

        </div>
        <div id='result' className='p-3 text-center shadow'>
          <h2>{resumeData.professionalData.name}</h2>
          <h4 className='text-primary'>{resumeData.professionalData.jobTitle}</h4>
          <p>{resumeData.professionalData.location} | {resumeData.professionalData.email}| {resumeData.professionalData.phone}</p>
          <div>
            <Link to={resumeData?.professionalData.github} target='_blank'> Github</Link> |
            <Link to={resumeData?.professionalData.linkedin} target='_blank'> LinkedIn</Link> |
            <Link to={resumeData?.professionalData.portfolio} target='_blank'> Portfolio</Link>
          </div>
          <Divider sx={{ fontSize: "20px", marginTop: "10px" }}>Summary</Divider>
          <p>{resumeData.summary}</p>

          <Divider sx={{ fontSize: "20px", marginTop: "10px" }}>Education</Divider>
          <h5>{resumeData.educationData.course}</h5>
          <p>{resumeData.educationData.college} | {resumeData.educationData.university} | {resumeData.educationData.year}</p>
          
          <h5>Professional Experience</h5>
          <Divider sx={{ fontSize: "20px", marginTop: "10px" }}>{resumeData.experience.jobRole}</Divider>
          
          <p>{resumeData.experience.company} | {resumeData.experience.jobLocation} | {resumeData.experience.duration}</p>
          <Divider sx={{ fontSize: "20px", marginTop: "10px" }}>Skills</Divider>

          <div className="d-flex flex-wrap gap-3 mt-2">
            {resumeData.skill.map((item, index) => (
              <button key={index} className="btn btn-primary">
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default preview