import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { students } from '../data/students';

const StudentDetail = () => {
    const { id } = useParams();
    const student = students.find(s => s.id === parseInt(id));

    if (!student) {
        return (
            <div className="container mt-5 text-center">
                <h2>Student not found</h2>
                <Link to="/" className="btn btn-primary mt-3">Back to List</Link>
            </div>
        );
    }

    return (
        <div className="container mt-5 d-flex justify-content-center align-items-start" style={{ minHeight: '80vh' }}>
            <div className="glass-panel p-5 animate-fade-up w-100 mx-auto" style={{ maxWidth: '900px' }}>
                <div className="row align-items-center">
                    <div className="col-md-5 text-center mb-4 mb-md-0">
                        <div className="position-relative d-inline-block">
                            <img
                                src={student.image}
                                className="rounded shadow-lg"
                                alt={student.fullName}
                                style={{
                                    width: '100%',
                                    maxWidth: '350px',
                                    height: 'auto',
                                    aspectRatio: '1/1',
                                    objectFit: 'cover',
                                    borderRadius: '24px',
                                    border: '1px solid rgba(255,255,255,0.3)'
                                }}
                            />
                        </div>
                    </div>
                    <div className="col-md-7 ps-md-5 text-center text-md-start">
                        <h1 className="display-4 fw-bold mb-2">{student.fullName}</h1>
                        <p className="text-secondary mb-4 fs-5">Student ID: {student.id}</p>

                        <div className="row g-3 mb-5 justify-content-center justify-content-md-start">
                            <div className="col-auto">
                                <div className="glass-card p-3 text-center" style={{ minWidth: '100px' }}>
                                    <small className="d-block text-secondary text-uppercase" style={{ fontSize: '0.7rem' }}>Group</small>
                                    <span className="fw-bold fs-5">{student.group}</span>
                                </div>
                            </div>
                            <div className="col-auto">
                                <div className="glass-card p-3 text-center" style={{ minWidth: '100px' }}>
                                    <small className="d-block text-secondary text-uppercase" style={{ fontSize: '0.7rem' }}>Year</small>
                                    <span className="fw-bold fs-5 text-primary">{student.year}</span>
                                </div>
                            </div>
                            <div className="col-auto">
                                <div className="glass-card p-3 text-center" style={{ minWidth: '100px' }}>
                                    <small className="d-block text-secondary text-uppercase" style={{ fontSize: '0.7rem' }}>GPA</small>
                                    <span className={`fw-bold fs-5 ${student.gpa >= 3.7 ? 'text-success' : student.gpa >= 3.0 ? 'text-warning' : 'text-danger'}`}>
                                        {student.gpa}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <Link to="/" className="glass-btn-secondary">
                            ← Back to Catalog
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentDetail;
