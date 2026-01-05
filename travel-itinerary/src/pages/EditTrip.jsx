// src/pages/EditTrip.jsx
import React, { useState } from 'react';
import { Container, Typography, TextField } from '@mui/material';

export default function EditTrip() {
    const [tripTitle, setTripTitle] = useState('Paris Adventure');
    const [tripNotes, setTripNotes] = useState('');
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

                </Container>
);
}
