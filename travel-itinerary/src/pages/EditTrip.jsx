// src/pages/EditTrip.jsx
import React, { useState, useEffect } from 'react';
import { Container, Typography, TextField, Button, Snackbar, Alert } from '@mui/material';


export default function EditTrip() {
    const [tripTitle, setTripTitle] = useState('Paris Adventure');
    const [tripNotes, setTripNotes] = useState('');
    const [saved, setSaved] = useState(false); // state to control snackbar visibility

    // Load saved trip info when the page first opens
    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem('trip-info'));
        
        if (saved) {
            setTripTitle(saved.title || 'Paris Adventure');
            setTripNotes(saved.notes || '');
  }
}, []);


    return (
    <Container
    maxWidth="md"
    sx={{
        py: 4,
    }}
    >
    <Typography variant="h3" component="h1" gutterBottom>
        Edit Trip
    </Typography>
    
    <Typography variant="body1" sx={{ mb: 2 }}>
        Update the details for your Paris adventure here. In the final version,
        you&apos;ll be able to tweak the trip name, dates, and notes for your group,
    </Typography>

    <TextField
    label="Trip title"
    fullWidth
    margin="normal"
    value={tripTitle}
    onChange={(e) => setTripTitle(e.target.value)}
    />
    <TextField
    label="Trip notes"
    fullWidth
    margin="normal"
    multiline
    minRows={4}
    value={tripNotes}
    onChange={(e) => setTripNotes(e.target.value)}
    />
    
    <Button
    variant="contained"
    sx={{ mt: 2 }}
    onClick={() => {
        const data = {
            title: tripTitle,
            notes: tripNotes,
  };

  localStorage.setItem('trip-info', JSON.stringify(data));

  console.log('Saved trip info:', data);

  setSaved(true);
}}

    >
    Save Changes
    </Button>

    <Snackbar
    open={saved}
    autoHideDuration={2500}
    onClose={() => setSaved(false)}
    anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
    >
    <Alert severity="success" variant="filled">
        Trip details saved!
    </Alert>
    </Snackbar>
    </Container>
);
}
