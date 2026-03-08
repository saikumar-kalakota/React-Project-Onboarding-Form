import React from "react";
import { Card, CardContent, Typography, Grid, TextField, FormLabel } from "@mui/material";

export default function AutDetails({ formData, handleChange }) {
  return (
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
  );
}