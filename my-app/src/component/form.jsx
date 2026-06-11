import { useEffect, useState } from "react";
import {
  Box,
  Paper,
  TextField,
  Button,
  MenuItem,
  Grid,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  Checkbox,
  Typography,
} from "@mui/material";

function Form() {
  const [form, setForm] = useState({
    name: "",
    address: "",
    email: "",
    age: "",
    gender: "",
    workType: "",
    active: false,
    photo: null,
  });

  // LIVE CONSOLE
  useEffect(() => {
    console.log("LIVE DATA:", form);
  }, [form]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handlePhoto = (e) => {
    const file = e.target.files[0];

    setForm((prev) => ({
      ...prev,
      photo: file,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("FINAL SAVED DATA:", form);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "#f4f6f8",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        py: 5,
      }}
    >
      <Paper
        elevation={4}
        sx={{
          width: 850,
          p: 4,
          borderRadius: 3,
        }}
      >
        {/* HEADER */}
        <Typography variant="h5" fontWeight="bold" mb={3}>
          Employee Form
        </Typography>

        <form onSubmit={handleSubmit}>

          {/* ================= PERSONAL INFO ================= */}
          <Typography fontWeight="600" mb={2}>
            Personal Information
          </Typography>

          <Grid container spacing={2}>

            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Name"
                name="name"
                value={form.name}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Email"
                name="email"
                value={form.email}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Address"
                name="address"
                value={form.address}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Age"
                name="age"
                type="number"
                value={form.age}
                onChange={handleChange}
              />
            </Grid>

            {/* GENDER */}
            <Grid item xs={12}>
              <FormControl>
                <FormLabel>Gender</FormLabel>
                <RadioGroup
                  row
                  name="gender"
                  value={form.gender}
                  onChange={handleChange}
                >
                  <FormControlLabel value="male" control={<Radio />} label="Male" />
                  <FormControlLabel value="female" control={<Radio />} label="Female" />
                </RadioGroup>
              </FormControl>
            </Grid>
          </Grid>

          {/* LINE */}
          <Box my={3} borderBottom="1px solid #e5e7eb" />

          {/* ================= JOB INFO ================= */}
          <Typography fontWeight="600" mb={2}>
            Job Information
          </Typography>

          <Grid container spacing={2}>

            <Grid item xs={6}>
              <TextField
                select
                fullWidth
                label="Work Type"
                name="workType"
                value={form.workType}
                onChange={handleChange}
              >
                <MenuItem value="developer">Developer</MenuItem>
                <MenuItem value="designer">Designer</MenuItem>
                <MenuItem value="marketing">Marketing</MenuItem>
              </TextField>
            </Grid>

            <Grid item xs={6}>
              <FormControlLabel
                control={
                  <Checkbox
                    name="active"
                    checked={form.active}
                    onChange={handleChange}
                  />
                }
                label="Active Employee"
              />
            </Grid>

            {/* PHOTO */}
            <Grid item xs={12}>
              <Button variant="outlined" component="label" fullWidth>
                Upload Photo
                <input
                  type="file"
                  hidden
                  accept="image/*"
                  onChange={handlePhoto}
                />
              </Button>

              {form.photo && (
                <Box mt={2} display="flex" alignItems="center" gap={2}>
                  <img
                    src={URL.createObjectURL(form.photo)}
                    alt="preview"
                    style={{
                      width: 70,
                      height: 70,
                      borderRadius: 10,
                      objectFit: "cover",
                      border: "1px solid #ddd",
                    }}
                  />
                  <Typography fontSize={13}>
                    {form.photo.name}
                  </Typography>
                </Box>
              )}
            </Grid>

          </Grid>

          {/* SUBMIT BUTTON */}
          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{
              mt: 3,
              py: 1.3,
              fontWeight: "bold",
              background: "#111827",
              borderRadius: 2,
              ":hover": { background: "#000" },
            }}
          >
            Save Employee
          </Button>

        </form>
      </Paper>
    </Box>
  );
}

export default Form;