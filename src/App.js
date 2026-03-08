import React, { useState } from "react";
import { Container, Typography, Button, createTheme, ThemeProvider } from "@mui/material";
import ProjectInfo from "./components/ProjectInfo";
import EmployeeDetails from "./components/EmployeeDetails";
import ManagerDetails from "./components/ManagerDetails";
import AUTDetails from "./components/AUTDetails";

const theme = createTheme({
  palette: {
    primary: { main: "#0d47a1" },
    secondary: { main: "#43a047" },
    background: { default: "#f5f7fa" }
  }
});

function App() {
  const [formData, setFormData] = useState({
    appId: "",
    name: "",
    empId: "",
    emailId: "",
    lob: "",
    location: "",
    techCenter: "",
    managerEmpId: "",
    managerEmailId: "",
    compatibilityTesting: false,
    autUrl: "",
    autHostingPlatform: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const validate = () => {
    let newErrors = {};
    if (!/^\d+$/.test(formData.appId)) newErrors.appId = "App ID must be numeric";
    if (!/^[A-Za-z\s]+$/.test(formData.name)) newErrors.name = "Name must contain only alphabets";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.emailId)) newErrors.emailId = "Invalid email format";
    if (formData.managerEmailId && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.managerEmailId)) {
      newErrors.managerEmailId = "Invalid manager email format";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log("Onboarding Data:", formData);
      alert("Form submitted successfully! Check console for details.");
    } else {
      alert("Please fix validation errors before submitting.");
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <Container maxWidth="lg" style={{ marginTop: "2rem" }}>
        <Typography variant="h4" gutterBottom>
          🚀 Team Onboarding Form
        </Typography>
        <form onSubmit={handleSubmit}>
          <ProjectInfo formData={formData} errors={errors} handleChange={handleChange} />
          <EmployeeDetails formData={formData} errors={errors} handleChange={handleChange} />
          <ManagerDetails formData={formData} errors={errors} handleChange={handleChange} />
          <AUTDetails formData={formData} handleChange={handleChange} />
          <Button
            type="submit"
            variant="contained"
            color="primary"
            size="large"
            sx={{ mt: 2, borderRadius: "8px", textTransform: "none" }}
          >
            Submit Form
          </Button>
        </form>
      </Container>
    </ThemeProvider>
  );
}

export default App;