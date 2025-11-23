"use client";

import DynamicForm from "@/components/form/DynamicForm";
import { Card, CardContent, Typography, Box } from "@mui/material";

export default function SignupPage() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f4f6f8",
        padding: 2,
      }}
    >
      <Card
        sx={{
          width: "100%",
          maxWidth: 450,
          borderRadius: 3,
          boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
          paddingY: 2,
        }}
      >
        <CardContent>
          <Typography
            variant="h5"
            sx={{
              textAlign: "center",
              fontWeight: 600,
              marginBottom: 3,
            }}
          >
            Signup Form
          </Typography>

          <DynamicForm />
        </CardContent>
      </Card>
    </Box>
  );
}
