import React from 'react'
import { Link } from 'react-router-dom'


function LandingPage() {
    return (
        <>
            <section style={{ width: "100%", overflow: "hidden", height: "450px", backgroundImage: "url('https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg')", backgroundSize: "cover", backgroundAttachment: "fixed" }}>
                <div className='row mt-5'>
                    <div className='col-12 col-md-4'></div>
                    <div className="col-12 col-md-4 shadow border py-5 rounded my-5 text-center bg-white">
                        <h4>Designed to get hired</h4>
                        <p>Your skill,Your Story,Your next job-all in one</p>
                        <Link to={"/resume"}><button className='btn btn-primary'>Make your resume</button></Link>
                    </div>
                    <div className='col-12 col-md-4'></div>
                </div>

            </section>

            <section className='p-5'>
                <h1 className='text-center'>Tools</h1>
                <div className="row align-item-center">
                    <div className="col-12 col-md-6">
                        <h4>Resume</h4>
                        <p>Create unlimited Resume And Easily edit them afterwards.</p>

                        <h4>Cover Letter</h4>
                        <p>Easily Write best Cover Letters</p>

                        <h4>Jobs</h4>
                        <p>Automatically receive new and relevant job posting</p>

                        <h4>Application</h4>
                        <p>Effortlessly manage and track your job application is an organized manner</p>
                    </div>
                    <div className="col-12 col-md-6">
                        <img src="https://png.pngtree.com/thumb_back/fh260/background/20230527/pngtree-the-resume-template-is-shown-on-the-table-image_2682833.jpg" className='w-75 ms-5' alt="" />
                    </div>
                </div>
            </section>

            <section style={{ width: "100%", overflow: "hidden", height: "450px", backgroundImage: "url('https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg')", backgroundSize: "cover", backgroundAttachment: "fixed" }}>

            </section>

            <section className="py-5" style={{ background: "linear-gradient(to bottom, #fff, #e5e5e5)" }}>
                <h1 className="text-center mb-5" style={{ fontFamily: "serif" }}>
                    Testimony
                </h1>

                <div className="container">
                    <div className="row align-items-center">

                        {/* Left Content */}
                        <div className="col-12 col-md-6">
                            <h2 style={{ fontFamily: "serif" }}>
                                Trusted by professionals worldwide.
                            </h2>

                            <p>
                                At LiveCareer, we don’t just help you create résumés — we help you land the job.
                                Whether you’re a seasoned professional or just starting out, our tools are
                                designed to get results.
                            </p>

                            <p>
                                In fact, users who used LiveCareer reported getting hired an average of
                                48 days faster.
                            </p>

                            <p>
                                Join thousands of job-seekers who’ve fast-tracked their careers with a
                                résumé that truly stands out.
                            </p>
                        </div>

                        {/* Right Images Grid */}
                        <div className="col-12 col-md-6">
                            <div className="row g-3">
                                {[
                                    "https://randomuser.me/api/portraits/women/44.jpg",
                                    "https://randomuser.me/api/portraits/women/65.jpg",
                                    "https://randomuser.me/api/portraits/men/32.jpg",
                                    "https://randomuser.me/api/portraits/men/76.jpg",
                                    "https://randomuser.me/api/portraits/women/12.jpg",
                                    "https://randomuser.me/api/portraits/men/41.jpg",
                                    "https://randomuser.me/api/portraits/men/55.jpg",
                                    "https://randomuser.me/api/portraits/women/81.jpg",
                                    "https://randomuser.me/api/portraits/men/18.jpg",
                                    "https://randomuser.me/api/portraits/men/63.jpg",
                                    "https://randomuser.me/api/portraits/women/29.jpg",
                                    "https://randomuser.me/api/portraits/women/50.jpg",
                                ].map((img, index) => (
                                    <div className="col-3" key={index}>
                                        <img
                                            src={img}
                                            alt=""
                                            className="img-fluid rounded-circle"
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </section>


        </>
    )
}

export default LandingPage