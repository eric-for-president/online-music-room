import { useState } from "react";
import {
    Grid,
    Typography,
    TextField,
    Button,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";

export default function RoomJoinPage() {
    const [roomCode, setRoomCode] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const handleTextFieldChange = (e) => {
        setRoomCode(e.target.value.toUpperCase());
        setError("");
    };

    const roomButtonPressed = () => {
        fetch("/api/join-room", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            credentials: "include",
            body: JSON.stringify({
                code: roomCode,
            }),
        })
            .then((response) => {
                if (response.ok) {
                    navigate(`/room/${roomCode}`);
                } else {
                    setError("Room not found.");
                }
            })
            .catch(() => {
                setError("Something went wrong.");
            });
    };

    return (
        <Grid container spacing={2} justifyContent="center">
            <Grid item xs={12}>
                <Typography variant="h4" align="center">
                    Join a Room
                </Typography>
            </Grid>

            <Grid item xs={12} md={6}>
                <TextField
                    error={Boolean(error)}
                    label="Room Code"
                    placeholder="Enter a Room Code"
                    value={roomCode}
                    helperText={error}
                    variant="outlined"
                    fullWidth
                    onChange={handleTextFieldChange}
                    inputProps={{
                        style: {
                            textAlign: "center",
                            textTransform: "uppercase",
                        },
                    }}
                />
            </Grid>

            <Grid item xs={12} align="center">
                <Button
                    variant="contained"
                    color="primary"
                    onClick={roomButtonPressed}
                    disabled={!roomCode}
                >
                    Enter Room
                </Button>
            </Grid>

            <Grid item xs={12} align="center">
                <Button
                    variant="contained"
                    color="secondary"
                    component={Link}
                    to="/"
                >
                    Back
                </Button>
            </Grid>
        </Grid>
    );
}
