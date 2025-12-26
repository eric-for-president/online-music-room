import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Grid, Button, Typography } from "@mui/material";
import CreateRoomPage from "./CreateRoomPage";

export default function Room({ leaveRoomCallback }) {
    const { roomCode } = useParams();
    const navigate = useNavigate();

    const [votesToSkip, setVotesToSkip] = useState(null);
    const [guestCanPause, setGuestCanPause] = useState(null);
    const [isHost, setIsHost] = useState(null);
    const [showSettings, setShowSettings] = useState(false);
    const [spotifyAuthenticated, setSpotifyAuthenticated] = useState(false);

    // -----------------------------
    // Fetch room details
    // -----------------------------
    const getRoomDetails = () => {
        fetch(`/api/get-room?code=${roomCode}`, {
            credentials: "include",
        })
            .then((res) => {
                if (!res.ok) {
                    if (leaveRoomCallback) leaveRoomCallback();
                    navigate("/");
                    return null;
                }
                return res.json();
            })
            .then((data) => {
                if (!data) return;
                setVotesToSkip(data.votes_to_skip);
                setGuestCanPause(data.guest_can_pause);
                setIsHost(data.is_host);
            })
            .catch((err) => {
                console.error("Failed to load room:", err);
                navigate("/");
            });
    };

    // -----------------------------
    // Spotify authentication
    // -----------------------------
    const authenticateSpotify = () => {
        fetch("/spotify/is-authenticated", {
            credentials: "include",
        })
            .then((res) => res.json())
            .then((data) => {
                setSpotifyAuthenticated(data.status);

                if (!data.status) {
                    fetch("/spotify/get-auth-url", {
                        credentials: "include",
                    })
                        .then((res) => res.json())
                        .then((data) => {
                            window.location.replace(data.url);
                        });
                }
            })
            .catch((err) => {
                console.error("Spotify authentication failed:", err);
            });
    };

    // -----------------------------
    // Load room on mount / roomCode change
    // -----------------------------
    useEffect(() => {
        getRoomDetails();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [roomCode]);

    // -----------------------------
    // Trigger Spotify auth when host is confirmed
    // -----------------------------
    useEffect(() => {
        if (isHost === true) {
            authenticateSpotify();
        }
    }, [isHost]);

    // -----------------------------
    // Leave room
    // -----------------------------
    const leaveButtonPressed = () => {
        fetch("/api/leave-room", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
        }).then(() => {
            if (leaveRoomCallback) leaveRoomCallback();
            navigate("/");
        });
    };

    // -----------------------------
    // Loading state
    // -----------------------------
    if (
        votesToSkip === null ||
        guestCanPause === null ||
        isHost === null
    ) {
        return <Typography align="center">Loading room...</Typography>;
    }

    // -----------------------------
    // Settings view (host only)
    // -----------------------------
    if (showSettings) {
        return (
            <Grid container spacing={2} justifyContent="center">
                <Grid item xs={12} align="center">
                    <CreateRoomPage
                        update={true}
                        votesToSkip={votesToSkip}
                        guestCanPause={guestCanPause}
                        roomCode={roomCode}
                        updateCallback={getRoomDetails}
                    />
                </Grid>

                <Grid item xs={12} align="center">
                    <Button
                        variant="contained"
                        color="error"
                        onClick={() => setShowSettings(false)}
                    >
                        Close
                    </Button>
                </Grid>
            </Grid>
        );
    }

    // -----------------------------
    // Main room view
    // -----------------------------
    return (
        <Grid container spacing={2} justifyContent="center">
            <Grid item xs={12} align="center">
                <Typography variant="h4">
                    Code: {roomCode}
                </Typography>
            </Grid>

            <Grid item xs={12} align="center">
                <Typography variant="h6">
                    Votes: {votesToSkip}
                </Typography>
            </Grid>

            <Grid item xs={12} align="center">
                <Typography variant="h6">
                    Guest Can Pause: {guestCanPause ? "Yes" : "No"}
                </Typography>
            </Grid>

            <Grid item xs={12} align="center">
                <Typography variant="h6">
                    Host: {isHost ? "Yes" : "No"}
                </Typography>
            </Grid>

            {isHost && (
                <Grid item xs={12} align="center">
                    <Button
                        variant="contained"
                        onClick={() => setShowSettings(true)}
                    >
                        Settings
                    </Button>
                </Grid>
            )}

            <Grid item xs={12} align="center">
                <Button
                    variant="contained"
                    color="error"
                    onClick={leaveButtonPressed}
                >
                    Leave Room
                </Button>
            </Grid>
        </Grid>
    );
}
