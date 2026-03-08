import React from "react";
import { Card, CardContent, Typography, Grid, TextField, FormLabel, Checkbox, FormControlLabel } from "@mui/material";

export default function ManagerDetails({ formData, errors, handleChange }) {
  return (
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
  );
}