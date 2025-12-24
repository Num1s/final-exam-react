import React from 'react';
import { Link } from 'react-router-dom';

const StudentCard = ({ student }) => {
    // Determine GPA Badge Color
    const getGpaBadgeClass = (gpa) => {
        if (gpa >= 3.7) return 'badge-gpa-high';
        if (gpa >= 3.0) return 'badge-gpa-mid';
        return 'badge-gpa-low';
    };

    return (
        <div className="glass-card h-100 p-4 d-flex flex-column align-items-center text-center">
            <div className="position-relative mb-3">
                <img
                    src={student.image}
                    className="rounded-circle shadow"
                    alt={student.fullName}
                    style={{
                        width: '120px',
                        height: '120px',
                        objectFit: 'cover',
                        border: '4px solid rgba(255,255,255,0.2)'
                    }}
                />
            </div>

            <h5 className="mb-1 fw-bold">{student.fullName}</h5>
            <div className="text-secondary small mb-3">ID: {student.id}</div>

            <div className="d-flex gap-2 flex-wrap justification-content-center mb-4">
                <span className="badge-glass badge-year">Year {student.year}</span>
                <span className="badge-glass badge-group">{student.group}</span>
                <span className={`badge-glass ${getGpaBadgeClass(student.gpa)}`}>
                    GPA {student.gpa}
                </span>
            </div>

            <div className="mt-auto w-100">
                <Link to={`/students/${student.id}`} className="glass-btn">
                    View Profile
                </Link>
            </div>
        </div>
    );
};

export default StudentCard;
