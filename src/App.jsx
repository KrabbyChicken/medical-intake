import { useState } from 'react' //stores and update the user's form across pages
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom' //enables page navigation, defines URL
import BasicInfoPage from './pages/BasicInfoPage'; //import pages to route to them
import SymptomsPage from './pages/SymptomsPage'; 
import ConfirmationPage from './pages/ConfirmationPage';

function App() { //centralizes form input
  const [formData, setFormData] = useState({  
    name: '',
    dob: '',
    email: '',
    symptoms: [],
    history: ''
  });

  //wraps the app in a routing context
  return (
    <Router> 
      <Routes>
        <Route
          path="/"
          element={<BasicInfoPage formData={formData} setFormData={setFormData} />}
        />
        <Route
          path="/symptoms"
          element={<SymptomsPage formData={formData} setFormData={setFormData} />}
        />
        <Route
          path="/confirmation"
          element={<ConfirmationPage formData={formData} />}
        />
      </Routes>
    </Router>
  );
}

export default App;
