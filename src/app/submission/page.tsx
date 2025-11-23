"use client";

import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Box,
  Chip,
  Divider,
  Paper,
} from "@mui/material";

export default function SubmissionsPage() {
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("signupSubmissions") || "[]");
    setSubmissions(data.reverse()); // latest first
  }, []);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#f5f7fa",
        padding: { xs: 2, md: 4 },
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Card
        sx={{
          width: "100%",
          maxWidth: 900,
          borderRadius: 4,
          boxShadow: "0px 10px 25px rgba(0,0,0,0.08)",
        }}
      >
        <CardContent sx={{ padding: { xs: 2, md: 4 } }}>
          <Typography
            variant="h4"
            sx={{
              textAlign: "center",
              fontWeight: 700,
              mb: 2,
            }}
          >
            User Submissions
          </Typography>

          <Typography
            variant="subtitle1"
            sx={{
              textAlign: "center",
              opacity: 0.7,
              mb: 3,
            }}
          >
            All signup form submissions stored locally
          </Typography>

          <Divider sx={{ mb: 3 }} />

          {submissions.length === 0 ? (
            <Box
              sx={{
                textAlign: "center",
                padding: 5,
                color: "#777",
              }}
            >
              <Typography variant="h6" sx={{ mb: 1 }}>
                No submissions found
              </Typography>
              <Typography>Fill the signup form to see entries here.</Typography>
            </Box>
          ) : (
            <Paper
              sx={{
                width: "100%",
                overflowX: "auto",
                borderRadius: 3,
                boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
              }}
            >
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: "#eef2f7" }}>
                    <TableCell sx={{ fontWeight: 700 }}>Full Name</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Email</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Gender</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>React Lover?</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Created At</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {submissions.map((sub: any, index: number) => (
                    <TableRow
                      key={sub.id}
                      sx={{
                        backgroundColor: index % 2 === 0 ? "#fafbfc" : "white",
                        "&:hover": { backgroundColor: "#f1f5f9" },
                      }}
                    >
                      <TableCell>{sub.data["Full Name"]}</TableCell>
                      <TableCell>{sub.data["Email"]}</TableCell>
                      <TableCell>
                        <Chip
                          label={sub.data["Gender"]}
                          color="primary"
                          size="small"
                        />
                      </TableCell>

                      <TableCell>
                        <Chip
                          label={
                            sub.data["Love React?"] === "Yes" ? "Yes" : "No"
                          }
                          color={
                            sub.data["Love React?"] === "Yes"
                              ? "success"
                              : "error"
                          }
                          size="small"
                        />
                      </TableCell>

                      <TableCell>
                        {new Date(sub.createdAt).toLocaleString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Paper>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}
