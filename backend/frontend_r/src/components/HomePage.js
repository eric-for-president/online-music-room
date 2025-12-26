import { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import { Grid, Button, ButtonGroup, Typography } from "@mui/material";

import RoomJoinPage from "./RoomJoinPage";
import CreateRoomPage from "./CreateRoomPage";
import Room from "./Room";

export default function HomePage({ name }) {
    const [roomCode, setRoomCode] = useState(null);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    useEffect(() => {
        fetch("/api/user-in-room", {
            credentials: "include",
        })
            .then((res) => res.json())
            .then((data) => {
                if (data.code) {
                    setRoomCode(data.code);
                    navigate(`/room/${data.code}`);
                }
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, [navigate]);

    const clearRoomCode = () => {
        setRoomCode(null);
    };

    if (loading) {
        return <Typography align="center">Loading...</Typography>;
    }

    const renderHomePage = () => (
        <Grid container spacing={3} justifyContent="center">
            <Grid item xs={12} align="center">
                <Typography variant="h3">
                    House Party
                </Typography>
            </Grid>

            <Grid item xs={12} align="center">
                <ButtonGroup variant="contained">
                    <Button onClick={() => navigate("/join")}>
                        Join a Room
                    </Button>
                    <Button
                        color="secondary"
                        onClick={() => navigate("/create")}
                    >
                        Create a Room
                    </Button>
                </ButtonGroup>
            </Grid>
        </Grid>
    );

    return (
        <Routes>
            <Route path="/" element={renderHomePage()} />
            <Route path="/join" element={<RoomJoinPage />} />
            <Route path="/create" element={<CreateRoomPage name={name} />} />
            <Route
                path="/room/:roomCode"
                element={<Room leaveRoomCallback={clearRoomCode} />}
            />
        </Routes>
    );
}
