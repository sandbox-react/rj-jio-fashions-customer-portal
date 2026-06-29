import { useState } from "react";
import {
  AppBar,
  Toolbar,
  Box,
  Container,
  Typography,
  IconButton,
  Badge,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  TextField,
  InputAdornment,
  useMediaQuery,
} from "@mui/material";

import { useTheme } from "@mui/material/styles";
import { useNavigate } from "react-router-dom";

import {
  Facebook,
  YouTube,
  LinkedIn,
  Search,
  Person,
  FavoriteBorder,
  ShoppingBagOutlined,
  Menu as MenuIcon,
  Close,
} from "@mui/icons-material";

const menuItems = [
  { name: "Women", path: "/women" },
  { name: "Men", path: "/men" },
  { name: "Kids", path: "/kids" },
  { name: "Accessories", path: "/accessories" },
  { name: "Contact", path: "/contact" },
];

export default function Header() {
  const theme = useTheme();
  const mobile = useMediaQuery(theme.breakpoints.down("md"));
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");

  const handleNavigate = (path) => {
    navigate(path);
    setOpen(false);
  };

  return (
    <>
      {/* ================= TOP HEADER ================= */}

      <Box
        sx={{
          background:
            "linear-gradient(90deg, #ED145B 0%, #F7941D 100%)",
          color: "#fff",
          height: 40,
          display: "flex",
          alignItems: "center",
        }}
      >
        <Container maxWidth="xl">
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              height: "100%",
            }}
          >
            <Typography
              sx={{
                fontSize: 14,
                fontWeight: 500,
                display: { xs: "none", sm: "block" },
              }}
            >
              +1 443-251-9453
            </Typography>

            <Typography
              sx={{
                fontSize: 14,
                fontWeight: 500,
                textAlign: "center",
                flex: 1,
                px: 2,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              8720 Baltimore National Pike, Ellicott City, MD 21042
            </Typography>

            <Box sx={{ display: "flex", gap: 1 }}>
              <IconButton
                size="small"
                sx={{
                  bgcolor: "#1877F2",
                  color: "#fff",
                  width: 24,
                  height: 24,
                  borderRadius: 1,
                }}
              >
                <Facebook sx={{ fontSize: 16 }} />
              </IconButton>

              <IconButton
                size="small"
                sx={{
                  bgcolor: "#000",
                  color: "#fff",
                  width: 24,
                  height: 24,
                  borderRadius: 1,
                }}
              >
                <Typography
                  sx={{
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  X
                </Typography>
              </IconButton>

              <IconButton
                size="small"
                sx={{
                  bgcolor: "#FF0000",
                  color: "#fff",
                  width: 24,
                  height: 24,
                  borderRadius: 1,
                }}
              >
                <YouTube sx={{ fontSize: 16 }} />
              </IconButton>

              <IconButton
                size="small"
                sx={{
                  bgcolor: "#0077B5",
                  color: "#fff",
                  width: 24,
                  height: 24,
                  borderRadius: 1,
                }}
              >
                <LinkedIn sx={{ fontSize: 16 }} />
              </IconButton>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* ================= MAIN HEADER ================= */}

      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: "#fff",
          borderBottom: "1px solid #ececec",
          color: "#000",
        }}
      >
        <Container maxWidth="xl">
          <Toolbar
            disableGutters
            sx={{
              height: 76,
              minHeight: 76,
              justifyContent: "space-between",
            }}
          >
            {/* LOGO */}

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                cursor: "pointer",
              }}
              onClick={() => navigate("/")}
            >
              <Box
                component="img"
                src="/Images/logo.svg"
                alt="Jio Fashions"
                sx={{
                  height: 70,
                  width: "auto",
                  objectFit: "contain",
                }}
              />
            </Box>

            {/* DESKTOP MENU */}

            {!mobile && (
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                {menuItems.map((item) => (
                  <Typography
                    key={item.name}
                    onClick={() => handleNavigate(item.path)}
                    sx={{
                      cursor: "pointer",
                      fontFamily: "Roboto",
                      fontWeight: 700,
                      fontSize: "14px",
                      lineHeight: "20px",
                      letterSpacing: "0.7px",
                      color: "#5B4040",
                      textTransform: "uppercase",

                      "&:hover": {
                        color: "#ED145B",
                      },
                    }}
                  >
                    {item.name}
                  </Typography>
                ))}
              </Box>
            )}

            {/* ICONS */}

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.5,
              }}
            >
              {/* <IconButton
                onClick={() => setSearchOpen(!searchOpen)}
              >
                <Search sx={{ color: "#ED145B" }} />
              </IconButton> */}

              <IconButton onClick={() => navigate("/account")}>
                <Person sx={{ color: "#ED145B" }} />
              </IconButton>

              <IconButton onClick={() => navigate("/wishlist")}>
                <FavoriteBorder sx={{ color: "#ED145B" }} />
              </IconButton>

              <IconButton onClick={() => navigate("/cart")}>
                <Badge badgeContent={2} color="error">
                  <ShoppingBagOutlined sx={{ color: "#ED145B" }} />
                </Badge>
              </IconButton>

              {mobile && (
                <IconButton onClick={() => setOpen(true)}>
                  <MenuIcon />
                </IconButton>
              )}
            </Box>
          </Toolbar>

          {/* SEARCH */}

          {searchOpen && (
            <Box sx={{ pb: 2 }}>
              <TextField
                fullWidth
                size="small"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search sx={{ color: "#ED145B" }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "40px",
                    backgroundColor: "#fff",
                  },
                }}
              />
            </Box>
          )}
        </Container>
      </AppBar>

      {/* ================= MOBILE DRAWER ================= */}

      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
      >
        <Box sx={{ width: 280 }}>
          <Box
            sx={{
              p: 2,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography fontWeight={700}>
              Menu
            </Typography>

            <IconButton onClick={() => setOpen(false)}>
              <Close />
            </IconButton>
          </Box>

          <List>
            {menuItems.map((item) => (
              <ListItem key={item.name} disablePadding>
                <ListItemButton
                  onClick={() =>
                    handleNavigate(item.path)
                  }
                >
                  <ListItemText
                    primary={item.name}
                    primaryTypographyProps={{
                      fontWeight: 700,
                      fontSize: 14,
                      color: "#5B4040",
                    }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
}