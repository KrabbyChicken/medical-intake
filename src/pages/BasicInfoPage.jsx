//step 1: imports
import { useState } from 'react'; //error handling
import { useNavigate } from 'react-router-dom'; //moving pages
import styles from '../styles/Form.module.css'; //styling

//step 2: component function
//receive data and track validation issues
function BasicInfoPage({ formData, setFormData }) {
    const navigate = useNavigate();
    const [errors, setErrors] = useState({});

    //step 3 handle input + validation
    //handleChange updates formData as user types
    const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
    //validate checks for empty fields
  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.dob.trim()) newErrors.dob = 'Date of birth is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    return newErrors;
  };
    //handleSubmit blocks navigation in case of error
  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      navigate('/symptoms');
    }
  };

  //step 4: jsx layout
  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Basic Information</h2>
      <form onSubmit={handleSubmit}>
        <input
          className={styles.input}
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name && <div className={styles.error}>{errors.name}</div>}

        <input
          className={styles.input}
          type="date"
          name="dob"
          value={formData.dob}
          onChange={handleChange}
        />
        {errors.dob && <div className={styles.error}>{errors.dob}</div>}

        <input
          className={styles.input}
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <div className={styles.error}>{errors.email}</div>}

        <button className={styles.button} type="submit">Next</button>
      </form>
    </div>
  );
}

//step 5: export

export default BasicInfoPage


