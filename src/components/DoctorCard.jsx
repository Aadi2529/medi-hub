import { Link } from "react-router-dom";
import "../styles/DoctorCard.css";

const DoctorCard = ({ doctor, showBookButton = false }) => {
  const getInitial = (name) => {
    const cleanName = name.replace(/^Dr\.\s*/i, "");
    return cleanName ? cleanName.charAt(0).toUpperCase() : name.charAt(0).toUpperCase();
  };

  return (
    <div className="doctor-card">
      <div className="doctor-avatar">
        {getInitial(doctor.name)}
      </div>
      <h3>{doctor.name}</h3>
      <p className="doctor-specialization">{doctor.specialization}</p>
      <p className="doctor-meta">Experience: {doctor.experience}</p>
      <p className="doctor-fee">Consultation Fee: ₹{doctor.fee}</p>
      {showBookButton && (
        <Link to="/user/book" state={{ doctorId: doctor.id }} className="btn btn-primary btn-sm">
          Book Now
        </Link>
      )}
    </div>
  );
};

export default DoctorCard;
