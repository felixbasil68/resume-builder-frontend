import React, { useEffect, useState } from 'react'
import { deleteResumeAPI, getAllResumeAPI } from '../services/allApi'
import { MdDelete } from "react-icons/md";

function History() {
  const [allResume, setAllResume] = useState([])
  const getAllResume = async () => {
    try {
      const result = await getAllResumeAPI()
      console.log(result);
      if (result.status == 200) {
        setAllResume(result.data)
      }
    } catch (error) {
      console.log(error);

    }
  }
  console.log(allResume)

  // delete  resume
const deleteAResume = async (id) => {
    try {
      const result = await deleteResumeAPI(id)
      console.log(result);
      getAllResume()
  
    } catch (error) {
      console.log(error);

    }
  }
 useEffect(() => {
    getAllResume()
  }, [])
  return (
    <>
      <div className="container">
        <div className="row mt-5">
          {
            allResume?.length > 0 ?
              allResume?.map((resume, index) => (
                <div key={index} className="col-4">
                  <div className="card mb-3" style={{ width: "100%" }}>
                    <div className="card-header d-flex justify-content-between">
                      <h4>{resume.professionalData.name}</h4>
                      <span onClick={()=>deleteAResume(resume?.id)} className="fs-5 text-danger btn d-flex justify-content-center align-items-center">
                        <MdDelete />
                      </span>
                    </div>
                    <div className="card-body">
                      <h5 className="card-title">{resume.professionalData.jobTitle}</h5>
                      <p className="card-text">{resume.summary}</p>
                    </div>
                  </div>
                </div>
              ))
              :
              <p>No Resumes Added</p>
          }
        </div>
      </div>
    </>
  )
}

export default History