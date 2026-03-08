import React from "react";
import { Card, CardContent, Typography, Grid, TextField, FormLabel } from "@mui/material";

export default function ProjectInfo({ formData, errors, handleChange }) {
  return (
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
            <FormLabel>Project Key</FormLabel>
            <TextField
              name="projectkey"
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
  );
}