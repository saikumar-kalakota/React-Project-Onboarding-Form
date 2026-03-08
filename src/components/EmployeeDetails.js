import React from "react";
import { Card, CardContent, Typography, Grid, TextField, FormLabel, MenuItem } from "@mui/material";

export default function EmployeeDetails({ formData, errors, handleChange }) {
  return (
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
  );
}