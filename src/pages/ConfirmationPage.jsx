import { useNavigate } from 'react-router-dom';
import styles from '../styles/Form.module.css';

function ConfirmationPage({ formData }) {
  const navigate = useNavigate();

  const handleEdit = () => {
    navigate('/');
  };

  const handleSubmit = () => {
    alert('Form submitted successfully!');
    // You can later replace this with an API call or redirect
  };

    return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Confirm Your Information</h2>
      <div><strong>Name:</strong> {formData.name}</div>
      <div><strong>Date of Birth:</strong> {formData.dob}</div>
      <div><strong>Email:</strong> {formData.email}</div>
      <div><strong>Symptoms:</strong> {formData.symptoms}</div>
      <div><strong>Medical History:</strong> {formData.history}</div>

      <div style={{ marginTop: '1.5rem' }}>
        <button className={styles.button} onClick={handleEdit}>Edit</button>
        <button className={styles.button} onClick={handleSubmit} style={{ marginLeft: '1rem' }}>Submit</button>
      </div>
    </div>
  );
}

export default ConfirmationPage;