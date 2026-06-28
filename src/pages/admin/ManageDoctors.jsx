import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import {
  getDoctors,
  addDoctor,
  deleteDoctor,
  updateDoctor,
} from "../../services/doctorService";
import "../../styles/ManageDoctors.css";

const emptyForm = {
  name: "",
  specialization: "",
  experience: "",
  fee: "",
};

const ManageDoctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const loadDoctors = () => {
    setDoctors(getDoctors());
  };

  useEffect(() => {
    loadDoctors();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      updateDoctor({ id: editingId, ...formData });
    } else {
      addDoctor(formData);
    }

    setFormData(emptyForm);
    setEditingId(null);
    loadDoctors();
  };

  const handleEdit = (doctor) => {
    setEditingId(doctor.id);
    setFormData({
      name: doctor.name,
      specialization: doctor.specialization,
      experience: doctor.experience,
      fee: doctor.fee,
    });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this doctor?")) {
      deleteDoctor(id);
      loadDoctors();
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData(emptyForm);
  };

  return (
    <div className="dashboard-layout">
      <Sidebar role="admin" />

      <main className="dashboard-main">
        <div className="dashboard-header">
          <div>
            <h1>Manage Doctors</h1>
            <p className="muted">Add, edit, or remove doctors from the clinic</p>
          </div>
        </div>

        <div className="dashboard-panel">
          <h2>{editingId ? "Edit Doctor" : "Add New Doctor"}</h2>
          <form onSubmit={handleSubmit} className="form form-grid">
            <div className="form-group">
              <label htmlFor="name">Doctor Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Dr. John Doe"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="specialization">Specialization</label>
              <input
                type="text"
                id="specialization"
                name="specialization"
                value={formData.specialization}
                onChange={handleChange}
                placeholder="Cardiologist"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="experience">Experience</label>
              <input
                type="text"
                id="experience"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                placeholder="5 years"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="fee">Consultation Fee (₹)</label>
              <input
                type="number"
                id="fee"
                name="fee"
                value={formData.fee}
                onChange={handleChange}
                placeholder="500"
                required
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                {editingId ? "Update Doctor" : "Add Doctor"}
              </button>
              {editingId && (
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={handleCancelEdit}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="dashboard-panel">
          <h2>All Doctors ({doctors.length})</h2>
          {doctors.length === 0 ? (
            <p className="muted">No doctors added yet.</p>
          ) : (
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Specialization</th>
                    <th>Experience</th>
                    <th>Fee</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {doctors.map((doctor) => (
                    <tr key={doctor.id}>
                      <td>{doctor.name}</td>
                      <td>{doctor.specialization}</td>
                      <td>{doctor.experience}</td>
                      <td>₹{doctor.fee}</td>
                      <td className="table-actions">
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() => handleEdit(doctor)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(doctor.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ManageDoctors;
