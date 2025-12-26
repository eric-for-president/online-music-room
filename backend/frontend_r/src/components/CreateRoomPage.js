import { useState } from "react";
import {
    Grid,
    Typography,
    TextField,
    FormControl,
    FormHelperText,
    RadioGroup,
    Radio,
    FormControlLabel,
    Button,
    Collapse,
    Alert,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";

export default function CreateRoomPage({
    name,
    votesToSkip = 2,
    guestCanPause = true,
    update = false,
    roomCode = null,
    updateCallback = () => {},
}) {
    const [currentVotes, setCurrentVotes] = useState(votesToSkip);
    const [currentGuestCanPause, setCurrentGuestCanPause] =
        useState(guestCanPause);

    const [errorMsg, setErrorMsg] = useState("");
    const [successMsg, setSuccessMsg] = useState("");

    const navigate = useNavigate();

    const handleVotesChange = (e) => {
        setCurrentVotes(e.target.value);
    };

    const handleGuestCanPauseChange = (e) => {
        setCurrentGuestCanPause(e.target.value === "true");
    };

    /* CREATE ROOM */
    const handleCreateRoom = () => {
        fetch("/api/create-room", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({
                votes_to_skip: currentVotes,
                guest_can_pause: currentGuestCanPause,
            }),
        })
            .then((res) => res.json())
            .then((data) => navigate(`/room/${data.code}`))
            .catch(() => setErrorMsg("Error creating room."));
    };

    /* UPDATE ROOM (HOST ONLY) */
    const handleUpdateRoom = () => {
        fetch("/api/update-room", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({
                votes_to_skip: currentVotes,
                guest_can_pause: currentGuestCanPause,
                code: roomCode,
            }),
        }).then((res) => {
            if (res.ok) {
                setSuccessMsg("Room updated successfully!");
                setErrorMsg("");
                updateCallback();
            } else {
                setErrorMsg("Error updating room.");
                setSuccessMsg("");
            }
        });
    };

    return (
        <Grid container spacing={2} justifyContent="center">
            {/* Alerts */}
            <Grid item xs={12}>
                <Collapse in={errorMsg !== "" || successMsg !== ""}>
                    {successMsg ? (
                        <Alert
                            severity="success"
                            onClose={() => setSuccessMsg("")}
                        >
                            {successMsg}
                        </Alert>
                    ) : (
                        <Alert
                            severity="error"
                            onClose={() => setErrorMsg("")}
                        >
                            {errorMsg}
                        </Alert>
                    )}
                </Collapse>
            </Grid>

            {/* Title */}
            <Grid item xs={12} align="center">
                <Typography variant="h4">
                    {update ? "Update Room" : "Create a Room"}
                </Typography>
                {!update && (
                    <Typography variant="subtitle1">
                        Welcome, {name}
                    </Typography>
                )}
            </Grid>

            {/* Guest Control */}
            <Grid item xs={12} align="center">
                <FormControl component="fieldset">
                    <FormHelperText align="center">
                        Guest Control of Playback State
                    </FormHelperText>
                    <RadioGroup
                        row
                        value={currentGuestCanPause.toString()}
                        onChange={handleGuestCanPauseChange}
                    >
                        <FormControlLabel
                            value="true"
                            control={<Radio />}
                            label="Play / Pause"
                            labelPlacement="bottom"
                        />
                        <FormControlLabel
                            value="false"
                            control={<Radio />}
                            label="No Control"
                            labelPlacement="bottom"
                        />
                    </RadioGroup>
                </FormControl>
            </Grid>

            {/* Votes */}
            <Grid item xs={12} align="center">
                <FormControl>
                    <TextField
                        required
                        type="number"
                        value={currentVotes}
                        onChange={handleVotesChange}
                        inputProps={{
                            min: 1,
                            style: { textAlign: "center" },
                        }}
                    />
                    <FormHelperText align="center">
                        Votes Required To Skip Song
                    </FormHelperText>
                </FormControl>
            </Grid>

            {/* Buttons */}
            {update ? (
                <Grid item xs={12} align="center">
                    <Button
                        variant="contained"
                        color="primary"
                        onClick={handleUpdateRoom}
                    >
                        Update Room
                    </Button>
                </Grid>
            ) : (
                <>
                    <Grid item xs={12} align="center">
                        <Button
                            variant="contained"
                            color="primary"
                            onClick={handleCreateRoom}
                        >
                            Create A Room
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
                </>
            )}
        </Grid>
    );
}
