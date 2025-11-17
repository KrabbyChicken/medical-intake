import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from '../styles/Form.module.css';

function SymptomsPage({ formData, setFormData }) {
    const navigate = useNavigate();
    const [errors, setErrors] = useState({});

const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.symptoms.trim()) newErrors.symptoms = 'Please describe your symptoms';
    if (!formData.history.trim()) newErrors.history = 'Please provide relevant medical history';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      navigate('/confirmation');
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Symptoms & History</h2>
      <form onSubmit={handleSubmit}>
        <textarea
          className={styles.textarea}
          name="symptoms"
          placeholder="Describe your symptoms"
          value={formData.symptoms}
          onChange={handleChange}
        />
        {errors.symptoms && <div className={styles.error}>{errors.symptoms}</div>}

        <textarea
          className={styles.textarea}
          name="history"
          placeholder="Provide relevant medical history"
          value={formData.history}
          onChange={handleChange}
        />
        {errors.history && <div className={styles.error}>{errors.history}</div>}

        <button className={styles.button} type="submit">Next</button>
      </form>
    </div>
  );
}

export default SymptomsPage;