"use client";

import { useState } from "react";
import {
  Button,
  Stack,
  Snackbar,
  Alert,
  CircularProgress,
  Card,
  CardContent,
  Typography,
  Box,
  Fade,
} from "@mui/material";
import { FieldRenderer } from "./FieldRenderer";
import { useDynamicForm } from "@/hooks/useDynamicForm";
import { formJSON } from "@/utils/jsonFormData";

export default function DynamicForm() {
  const { form } = useDynamicForm();
  const { register, handleSubmit, formState, reset } = form;
  const [loading, setLoading] = useState(false);
  const [snack, setSnack] = useState<{ open: boolean; msg?: string }>({
    open: false,
    msg: "",
  });

  const onSubmit = async (data: any) => {
    try {
      setLoading(true);

      const key = "signupSubmissions";
      const existing = JSON.parse(localStorage.getItem(key) || "[]");
      const submission = {
        id: Date.now().toString(),
        data,
        createdAt: new Date().toISOString(),
      };
      existing.push(submission);
      localStorage.setItem(key, JSON.stringify(existing));

      setSnack({ open: true, msg: "Form submitted successfully!" });
      reset();
    } catch (err) {
      console.error(err);
      setSnack({ open: true, msg: "Failed to submit. Try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Fade in timeout={400}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          width: "100%",
          padding: 2,
        }}
      >
        <Card
          sx={{
            width: "100%",
            maxWidth: 480,
            borderRadius: 4,
            boxShadow: "0px 10px 35px rgba(0,0,0,0.10)",
            paddingY: 1,
            background: "#ffffff",
          }}
        >
          <CardContent sx={{ px: { xs: 2, md: 4 }, py: 4 }}>
            <Typography
              variant="h4"
              sx={{
                textAlign: "center",
                fontWeight: 700,
                mb: 1,
              }}
            >
              Signup
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{
                textAlign: "center",
                color: "#666",
                mb: 4,
              }}
            >
              Fill the form below to continue
            </Typography>

            <form onSubmit={handleSubmit(onSubmit)}>
              <Stack spacing={3}>
                {formJSON.data.map((field) => (
                  <FieldRenderer
                    key={field.id}
                    field={field}
                    register={register}
                    errors={formState.errors}
                  />
                ))}

                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  fullWidth
                  disabled={loading}
                  sx={{
                    py: 1.4,
                    fontSize: "1rem",
                    borderRadius: 3,
                    textTransform: "none",
                  }}
                >
                  {loading ? <CircularProgress size={24} /> : "Submit Now"}
                </Button>
              </Stack>
            </form>
          </CardContent>
        </Card>

        <Snackbar
          open={snack.open}
          autoHideDuration={3000}
          onClose={() => setSnack({ open: false, msg: "" })}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert
            severity="success"
            sx={{ width: "100%" }}
            onClose={() => setSnack({ open: false, msg: "" })}
          >
            {snack.msg}
          </Alert>
        </Snackbar>
      </Box>
    </Fade>
  );
}
