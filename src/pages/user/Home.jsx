import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import DoctorCard from "../../components/DoctorCard";
import { getDoctors } from "../../services/doctorService";
import "../../styles/Home.css";

const Home = () => {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    setDoctors(getDoctors());
  }, []);

  return (
    <div className="dashboard-layout">
      <Sidebar role="user" />

      <main className="dashboard-main">
        <div className="dashboard-header">
          <div>
            <h1>Available Doctors</h1>
            <p className="muted">Book consultations with our expert healthcare professionals</p>
          </div>
        </div>

        <div className="dashboard-panel">
          {doctors.length === 0 ? (
            <p className="muted">No doctors available at the moment.</p>
          ) : (
            <div className="doctors-grid">
              {doctors.map((doctor) => (
                <DoctorCard key={doctor.id} doctor={doctor} showBookButton={true} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Home;