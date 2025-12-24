import React, { useState } from 'react';
import { students } from '../data/students';
import StudentCard from './StudentCard';

const StudentList = () => {
    const [visibleCount, setVisibleCount] = useState(10);

    const showMore = () => {
        setVisibleCount(prev => prev + 10);
    };

    const visibleStudents = students.slice(0, visibleCount);
    const hasMore = visibleCount < students.length;

    return (
        <div className="container mt-5 d-flex flex-column align-items-center">
            <h1 className="mb-5 text-center fw-bold w-100" style={{ letterSpacing: '-0.02em' }}>Student Catalog</h1>
            <div className="row justify-content-center g-4 w-100">
                {visibleStudents.map((student, index) => (
                    <div key={student.id}
                        style={{ animationDelay: `${index * 50}ms` }}
                        className="col-12 col-sm-6 col-md-4 col-lg-3 d-flex justify-content-center animate-fade-up">
                        <StudentCard student={student} />
                    </div>
                ))}
            </div>

            {hasMore && (
                <div className="text-center mb-5 mt-5">
                    <button className="glass-btn btn-lg px-5 py-3" onClick={showMore}>
                        See more
                    </button>
                </div>
            )}
        </div>
    );
};

export default StudentList;
