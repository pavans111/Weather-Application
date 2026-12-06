import React from 'react';
import { Button, Stack } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import SendIcon from "@mui/icons-material/Send";

export default function ButtonTest() {
  return (
    <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
      <Button variant="contained" color="error" startIcon={<DeleteIcon />}>
        Delete
      </Button>
      <Button variant="contained" color="success" endIcon={<SendIcon />}>
        Submit
      </Button>
      <Button variant="outlined" disabled>
        Disabled
      </Button>
    </Stack>
  );
}
