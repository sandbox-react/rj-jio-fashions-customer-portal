import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Grid,
  IconButton,
} from "@mui/material";

import {
  Share,
  Language,
  Email,
} from "@mui/icons-material";

export default function Footer() {
  return (
    <Box>
      {/* ================= NEWSLETTER ================= */}

      <Box
        sx={{
          bgcolor: "#121212",
          color: "#fff",
          py: { xs: 8, md: 12 },
          textAlign: "center",
        }}
      >
        <Container maxWidth="md">
          <Typography
            sx={{
              fontSize: { xs: 38, md: 60 },
              fontWeight: 700,
              mb: 3,
            }}
          >
            Join The JIO Fashions
          </Typography>

          <Typography
            sx={{
              color: "#BDBDBD",
              fontSize: 18,
              lineHeight: 1.8,
              mb: 6,
            }}
          >
            Be the first to discover new collections, receive style guides,
            and gain access to exclusive private sales.
          </Typography>

          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              gap: 2,
              justifyContent: "center",
              alignItems: "center",
              mb: 3,
            }}
          >
            <TextField
              variant="standard"
              placeholder="Your email address"
              InputProps={{
                disableUnderline: true,
              }}
              sx={{
                width: { xs: "100%", md: 420 },

                "& input": {
                  color: "#fff",
                  pb: 2,
                },

                borderBottom: "1px solid #E8C8C8",
              }}
            />

            <Button
              sx={{
                width: 180,
                height: 52,
                background:
                  "linear-gradient(90deg,#ff006e,#ff6b4a)",
                color: "#fff",
                fontWeight: 700,
                letterSpacing: "2px",
                borderRadius: 0,

                "&:hover": {
                  background:
                    "linear-gradient(90deg,#ff006e,#ff6b4a)",
                },
              }}
            >
              SUBSCRIBE
            </Button>
          </Box>

          <Typography
            sx={{
              color: "#8A8A8A",
              fontSize: 12,
            }}
          >
            By subscribing, you agree to our Privacy Policy and Terms of
            Service.
          </Typography>
        </Container>
      </Box>

      {/* ================= FOOTER ================= */}

      <Box
        sx={{
          background:
            "linear-gradient(90deg,#ED145B 0%, #FF6B4A 100%)",
          color: "#fff",
          py: 7,
        }}
      >
        <Container maxWidth="xl">
          <Grid container spacing={5}>
            {/* LOGO SECTION */}

            <Grid size={{ xs: 12, md: 3 }}>
              <Box
                component="img"
                src="/Images/logo.svg"
                alt="logo"
                sx={{
                  width: 200,
                  bgcolor: "#fff",
                  p: 1,
                  borderRadius: 1,
                  mb: 3,
                }}
              />

              <Typography
                sx={{
                  fontSize: 18,
                  lineHeight: 1.8,
                  mb: 3,
                  maxWidth: 280,
                }}
              >
                © 2026 JIO Fashions. Elevating Ethnic Elegance.
                Experience the pinnacle of handcrafted luxury.
              </Typography>

              <Box sx={{ display: "flex", gap: 1 }}>
                <IconButton sx={{ color: "#fff" }}>
                  <Share />
                </IconButton>

                <IconButton sx={{ color: "#fff" }}>
                  <Language />
                </IconButton>

                <IconButton sx={{ color: "#fff" }}>
                  <Email />
                </IconButton>
              </Box>
            </Grid>

            {/* EXPLORE */}

            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Typography
                sx={{
                  fontWeight: 700,
                  letterSpacing: 2,
                  mb: 4,
                }}
              >
                EXPLORE
              </Typography>

              {[
                "About Us",
                "Sitemap",
                "Size Guide",
                "Sustainability",
              ].map((item) => (
                <Typography
                  key={item}
                  sx={{
                    mb: 2,
                    cursor: "pointer",
                  }}
                >
                  {item}
                </Typography>
              ))}
            </Grid>

            {/* ASSISTANCE */}

            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Typography
                sx={{
                  fontWeight: 700,
                  letterSpacing: 2,
                  mb: 4,
                }}
              >
                ASSISTANCE
              </Typography>

              {[
                "Shipping & Returns",
                "Privacy Policy",
                "Contact Us",
                "FAQs",
              ].map((item) => (
                <Typography
                  key={item}
                  sx={{
                    mb: 2,
                    cursor: "pointer",
                  }}
                >
                  {item}
                </Typography>
              ))}
            </Grid>

            {/* STORES */}

            <Grid size={{ xs: 12, md: 3 }}>
              <Typography
                sx={{
                  fontWeight: 700,
                  letterSpacing: 2,
                  mb: 4,
                }}
              >
                VISIT OUR STORES
              </Typography>

              <Typography
                sx={{
                  mb: 3,
                  lineHeight: 1.8,
                }}
              >
                Experience JIO in person at our flagship locations.
              </Typography>

              <Typography
                sx={{
                  mb: 4,
                  fontWeight: 500,
                }}
              >
                Mumbai • Delhi • London • New York
              </Typography>

              <Button
                variant="outlined"
                fullWidth
                sx={{
                  color: "#fff",
                  borderColor: "rgba(255,255,255,.6)",
                  borderRadius: 0,
                  py: 1.5,

                  "&:hover": {
                    borderColor: "#fff",
                  },
                }}
              >
                LOCATE STORE
              </Button>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}