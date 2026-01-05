// src/pages/EditTrip.jsx
import React from 'react';
import { Container, Typography } from '@mui/material';

export default function EditTrip() {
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
                </Container>
);
}
