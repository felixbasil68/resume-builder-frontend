
import React, { useState } from 'react'
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import { addResumeAPI } from '../services/allApi';
import Swal from 'sweetalert2'

const steps = ['Basic information', 'Contact Details', 'Education Details', 'Work Experience', 'Skills & Certifications', 'Review & Submit'];

function StepperForm({ setResumeData, resumeData, setIsResumeAdded, setResumeId }) {
  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());
  const [inputSkill, setInputSkill] = useState("");
  const skillSuggestionArray = ["React", "HTML", "CSS", "JAVASCRIPT", "NODE", "JAVA"]
  // console.log(resumeData)

  const isStepOptional = (step) => {
    return step === 1;
  };

  const isStepSkipped = (step) => {
    return skipped.has(step);
  };

  const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped(newSkipped);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      // You probably want to guard against something like this,
      // it should never occur unless someone's actively trying to break something.
      throw new Error("You can't skip a step that isn't optional.");
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  //add skill
  const addSkill = (inputSkill) => {
    console.log(inputSkill)
    if (!inputSkill) {
      alert(`please add a skill`)
    } else {
      if (resumeData.skill.includes(inputSkill)) {
        alert(`${inputSkill} Already added`)

      } else {
        setResumeData({ ...resumeData, skill: [...resumeData.skill, inputSkill] })
      }
    }
  };
  const handleDeleteSkill = (delSkill) => {
    console.log(delSkill);
    setResumeData({ ...resumeData, skill: resumeData.skill.filter(item => item != delSkill) })
  }

  const renderStepArrayContent = (activeStep) => {
    switch (activeStep) {
      case 0: return (
        <div>
          <h1>Personal Details</h1>
          <div className='d-flex row p-3 gap-2'>
            <TextField id="outlined-basic" value={resumeData.professionalData.name} onChange={(e) => setResumeData({ ...resumeData, professionalData: ({ ...resumeData.professionalData, name: e.target.value }) })} label="Full Name" variant="outlined" />
            <TextField id="outlined-basic" value={resumeData.professionalData.jobTitle} onChange={(e) => setResumeData({ ...resumeData, professionalData: ({ ...resumeData.professionalData, jobTitle: e.target.value }) })} label="Job Title" variant="outlined" />
            <TextField id="outlined-basic" value={resumeData.professionalData.location} onChange={(e) => setResumeData({ ...resumeData, professionalData: ({ ...resumeData.professionalData, location: e.target.value }) })} label="Location" variant="outlined" />
          </div>
        </div>
      )
      case 1: return (
        <div>
          <h1>Contact Details</h1>
          <div className='d-flex row p-3 gap-2'>
            <TextField id="outlined-basic" value={resumeData.professionalData.email} onChange={(e) => setResumeData({ ...resumeData, professionalData: ({ ...resumeData.professionalData, email: e.target.value }) })} label="Email" variant="outlined" />
            <TextField id="outlined-basic" value={resumeData.professionalData.phone} onChange={(e) => setResumeData({ ...resumeData, professionalData: ({ ...resumeData.professionalData, phone: e.target.value }) })} label="Phone Number" variant="outlined" />
            <TextField id="outlined-basic" value={resumeData.professionalData.github} onChange={(e) => setResumeData({ ...resumeData, professionalData: ({ ...resumeData.professionalData, github: e.target.value }) })} label="GitHub Profile Link" variant="outlined" />
            <TextField id="outlined-basic" value={resumeData.professionalData.linkedin} onChange={(e) => setResumeData({ ...resumeData, professionalData: ({ ...resumeData.professionalData, linkedin: e.target.value }) })} label="LinkedIn Profile Link" variant="outlined" />
            <TextField id="outlined-basic" value={resumeData.professionalData.portfolio} onChange={(e) => setResumeData({ ...resumeData, professionalData: ({ ...resumeData.professionalData, portfolio: e.target.value }) })} label="Portfolio Profile Link" variant="outlined" />
          </div>
        </div>
      )
      case 2: return (
        <div>
          <h1>Education Details</h1>
          <div className='d-flex row p-3 gap-2'>
            <TextField id="outlined-basic" value={resumeData.educationData.course} onChange={(e) => setResumeData({ ...resumeData, educationData: ({ ...resumeData.educationData, course: e.target.value }) })} label="Course" variant="outlined" />
            <TextField id="outlined-basic" value={resumeData.educationData.college} onChange={(e) => setResumeData({ ...resumeData, educationData: ({ ...resumeData.educationData, college: e.target.value }) })} label="College Name" variant="outlined" />
            <TextField id="outlined-basic" value={resumeData.educationData.university} onChange={(e) => setResumeData({ ...resumeData, educationData: ({ ...resumeData.educationData, university: e.target.value }) })} label="University Name" variant="outlined" />
            <TextField id="outlined-basic" value={resumeData.educationData.year} onChange={(e) => setResumeData({ ...resumeData, educationData: ({ ...resumeData.educationData, year: e.target.value }) })} label="Year of Passout" variant="outlined" />

          </div>
        </div>
      )
      case 3: return (
        <div>
          <h1>Professional Details</h1>npm ru
          <div className='d-flex row p-3 gap-2'>
            <TextField id="outlined-basic" value={resumeData.experience.jobRole} onChange={(e) => setResumeData({ ...resumeData, experience: ({ ...resumeData.experience, jobRole: e.target.value }) })} label="Job or Internship" variant="outlined" />
            <TextField id="outlined-basic" value={resumeData.experience.company} onChange={(e) => setResumeData({ ...resumeData, experience: ({ ...resumeData.experience, company: e.target.value }) })} label="Company Name" variant="outlined" />
            <TextField id="outlined-basic" value={resumeData.experience.jobLocation} onChange={(e) => setResumeData({ ...resumeData, experience: ({ ...resumeData.experience, jobLocation: e.target.value }) })} label="Location" variant="outlined" />
            <TextField id="outlined-basic" value={resumeData.experience.duration} onChange={(e) => setResumeData({ ...resumeData, experience: ({ ...resumeData.experience, duration: e.target.value }) })} label="Duration" variant="outlined" />

          </div>
        </div>
      )
      case 4: return (
        <div className=''>
          <h1>Skills</h1>

          <div className='d-flex align-items-center justify-content-between px-3'>
            <TextField value={inputSkill} onChange={(e) => setInputSkill(e.target.value)}
              sx={{ width: '600px' }}
              id="outlined-basic"
              label="Enter Skills"
              variant="outlined"
            />
            <Button onClick={() => addSkill(inputSkill)} variant='outlined'>Add</Button>
          </div>

          <div>
            <h3>Suggestions :</h3>
            <div className='d-flex flex-wrap gap-4 mt-3'>
              {skillSuggestionArray.map((skill) => (<Button onClick={() => addSkill(skill)} variant='outlined'>{skill}</Button>))}

            </div>
          </div>

          <div>
            <h3>Added Skills :</h3>
            <div className='d-flex flex-wrap gap-4 mt-3'>{resumeData.skill.map((item) => (<span className='btn btn-primary me-3 mb-2'>
              {item}
              <button onClick={() => handleDeleteSkill(item)} className='btn text-light'>X</button>
            </span>

            ))}

            </div>
          </div>
        </div>
      )
      case 5: return (
        <div>
          <h1>Professional Summary</h1>
          <div className='d-flex row p-3 gap-2'>
            <TextField onChange={(e) => setResumeData({ ...resumeData, summary: e.target.value })}
              multiline
              rows={5}
              id="outlined-basic"
              label="Job or Internship"
              variant="outlined"
            />



          </div>
        </div>
      )
    }

  }
  const handleSubmit = async () => {
    const { name, jobTitle, location } = resumeData.professionalData
    if (!name || !jobTitle || !location) {
      alert(`fill the data completely`)
    } else {
      try {
        const result = await addResumeAPI(resumeData)
        console.log(result);
        if (result.status == 201) {
          setResumeId(result.data.id)
          setIsResumeAdded(true)
          // alert("resume added ")
          Swal.fire({
            title: "resume added!",
            icon: "success",

          });
        } else {
          Swal.fire({
            title: 'Error in Adding Resume!',
            icon: 'error',
      
          })
        }
      } catch (error) {
        console.log(error)
      }
    }
  }

  return (
    <>
      <Box sx={{ width: '100%' }}>
        <Stepper activeStep={activeStep}>
          {steps.map((label, index) => {
            const stepProps = {};
            const labelProps = {};
            if (isStepOptional(index)) {
              labelProps.optional = (
                <Typography variant="caption">Optional</Typography>
              );
            }
            if (isStepSkipped(index)) {
              stepProps.completed = false;
            }
            return (
              <Step key={label} {...stepProps}>
                <StepLabel {...labelProps}>{label}</StepLabel>
              </Step>
            );
          })}
        </Stepper>
        {activeStep === steps.length ? (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>
              All steps completed - you&apos;re finished
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
              <Box sx={{ flex: '1 1 auto' }} />
              <Button onClick={handleReset}>Reset</Button>
              <Button onClick={handleSubmit}>Submit</Button>
            </Box>
          </React.Fragment>
        ) : (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>

            {renderStepArrayContent(activeStep)}

            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
              <Button
                color="inherit"
                disabled={activeStep === 0}
                onClick={handleBack}
                sx={{ mr: 1 }}
              >
                Back
              </Button>
              <Box sx={{ flex: '1 1 auto' }} />
              {isStepOptional(activeStep) && (
                <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                  Skip
                </Button>
              )}
              <Button onClick={handleNext}>
                {activeStep === steps.length - 1 ? 'Finish' : 'Next'}
              </Button>
            </Box>
          </React.Fragment>
        )}
      </Box>

    </>
  )
}

export default StepperForm