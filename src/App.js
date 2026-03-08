// src/App.js
import React, { useState } from "react";
import {
  Container,
  Card,
  CardContent,
  Typography,
  TextField,
  Checkbox,
  FormControlLabel,
  Button,
  MenuItem,
  Grid,
  FormLabel,
  createTheme,
  ThemeProvider
} from "@mui/material";

const theme = createTheme({
  palette: {
    primary: { main: "#0d47a1" },
    secondary: { main: "#43a047" },
    background: { default: "#f5f7fa" }
  },
  typography: {
    h4: { fontWeight: 700, color: "#0d47a1" },
    h6: { fontWeight: 600, marginBottom: "0.75rem" }
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          marginBottom: "1.5rem"
        }
      }
    }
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

    // App ID numeric only
    if (!/^\d+$/.test(formData.appId)) {
      newErrors.appId = "App ID must be numeric";
    }

    // Name alphabets only
    if (!/^[A-Za-z\s]+$/.test(formData.name)) {
      newErrors.name = "Name must contain only alphabets";
    }

    // Email must contain @ and valid format
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.emailId)) {
      newErrors.emailId = "Invalid email format";
    }

    // Manager Email validation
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
          {/* Basic Info */}
          <Card>
            <CardContent>
              <Typography variant="h6" color="primary">Basic Info</Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <FormLabel>App ID</FormLabel>
                  <TextField
                    name="appId"
                    value={formData.appId}
                    onChange={handleChange}
                    fullWidth
                    variant="outlined"
                    error={!!errors.appId}
                    helperText={errors.appId}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormLabel>Name</FormLabel>
                  <TextField
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    fullWidth
                    variant="outlined"
                    error={!!errors.name}
                    helperText={errors.name}
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Employee Details */}
          <Card>
            <CardContent>
              <Typography variant="h6" color="secondary">Employee Details</Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <FormLabel>Employee ID</FormLabel>
                  <TextField
                    name="empId"
                    value={formData.empId}
                    onChange={handleChange}
                    fullWidth
                    variant="outlined"
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormLabel>Email ID</FormLabel>
                  <TextField
                    name="emailId"
                    value={formData.emailId}
                    onChange={handleChange}
                    fullWidth
                    variant="outlined"
                    error={!!errors.emailId}
                    helperText={errors.emailId}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormLabel>Line of Business (LOB)</FormLabel>
                  <TextField
                    select
                    name="lob"
                    value={formData.lob}
                    onChange={handleChange}
                    fullWidth
                    variant="outlined"
                  >
                    <MenuItem value="">Select Business Line</MenuItem>
                    <MenuItem value="Retail">Retail</MenuItem>
                    <MenuItem value="Finance">Finance</MenuItem>
                    <MenuItem value="Healthcare">Healthcare</MenuItem>
                    <MenuItem value="Technology">Technology</MenuItem>
                  </TextField>
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormLabel>Location</FormLabel>
                  <TextField
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    fullWidth
                    variant="outlined"
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormLabel>Tech Center</FormLabel>
                  <TextField
                    name="techCenter"
                    value={formData.techCenter}
                    onChange={handleChange}
                    fullWidth
                    variant="outlined"
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Manager Details */}
          <Card>
            <CardContent>
              <Typography variant="h6" color="primary">Manager Details</Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <FormLabel>Manager's Emp ID</FormLabel>
                  <TextField
                    name="managerEmpId"
                    value={formData.managerEmpId}
                    onChange={handleChange}
                    fullWidth
                    variant="outlined"
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormLabel>Manager's Email ID</FormLabel>
                  <TextField
                    name="managerEmailId"
                    value={formData.managerEmailId}
                    onChange={handleChange}
                    fullWidth
                    variant="outlined"
                    error={!!errors.managerEmailId}
                    helperText={errors.managerEmailId}
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        name="compatibilityTesting"
                        checked={formData.compatibilityTesting}
                        onChange={handleChange}
                        color="primary"
                      />
                    }
                    label="Compatibility Testing Needed?"
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* AUT Details */}
          <Card>
            <CardContent>
              <Typography variant="h6" color="secondary">AUT Details</Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <FormLabel>AUT URL</FormLabel>
                  <TextField
                    name="autUrl"
                    value={formData.autUrl}
                    onChange={handleChange}
                    fullWidth
                    variant="outlined"
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormLabel>AUT Hosting Platform</FormLabel>
                  <TextField
                    name="autHostingPlatform"
                    value={formData.autHostingPlatform}
                    onChange={handleChange}
                    fullWidth
                    variant="outlined"
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>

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
