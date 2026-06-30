import { useEffect, useMemo, useState } from "react";
import {
    Box,
    Container,
    Typography,
    Checkbox,
    FormControlLabel,
    Slider,
    Grid,
    Card,
    CardMedia,
    CardContent,
    IconButton,
    Divider,
    Button,
    MenuItem,
    Select,
} from "@mui/material";

import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Snackbar,
    Alert,
} from "@mui/material";

import { getData, postData } from "../../Axios/axios";
import { useNavigate } from "react-router-dom";

export default function Women() {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);

    const [wishlist, setWishlist] = useState([]);

    const [selectedGender, setSelectedGender] =
        useState("women");

    const [selectedCategories, setSelectedCategories] = useState([]);
    const [selectedSizes, setSelectedSizes] = useState([]);

    const [priceRange, setPriceRange] =
        useState([0, 10000]);

    const [visibleCount, setVisibleCount] =
        useState(12);

    const [sortBy, setSortBy] =
        useState("featured");
    const [selectedColors, setSelectedColors] = useState([]);
    const [loginDialogOpen, setLoginDialogOpen] =
        useState(false);

    const [snackbarOpen, setSnackbarOpen] =
        useState(false);

    const [snackbarMessage, setSnackbarMessage] =
        useState("");
    const navigate = useNavigate();

    const handleProductClick = (product) => {
        navigate(`/product/${product.id}`, {
            state: {
                product,
            },
        });
    };

    const fetchProducts = async () => {
        try {
            const response = await getData(
                "/public/products"
            );

            if (response?.success) {
                const data = response.data || [];

                setProducts(data);

                const womenProducts =
                    data.filter(
                        (item) =>
                            item.gender_section === "women"
                    );

                setFilteredProducts(womenProducts);

                const prices = data.map((item) =>
                    Number(
                        item.discount_price ||
                        item.base_price
                    )
                );

                const min = Math.min(...prices);
                const max = Math.max(...prices);

                setPriceRange([
                    Math.floor(min),
                    Math.ceil(max),
                ]);
            }
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const genders = useMemo(
        () => [
            ...new Set(
                products.map(
                    (item) =>
                        item.gender_section
                )
            ),
        ],
        [products]
    );

    const categories = useMemo(
        () =>
            [
                ...new Set(
                    products
                        .filter(
                            (item) =>
                                item.gender_section ===
                                selectedGender
                        )
                        .map(
                            (item) =>
                                item.category?.name
                        )
                ),
            ],
        [products, selectedGender]
    );
    const sizes = useMemo(() => {
        return [
            ...new Set(
                products
                    .flatMap(
                        (product) =>
                            product.variants?.map(
                                (variant) => variant.size
                            ) || []
                    )
                    .filter(Boolean)
            ),
        ].sort((a, b) => {
            const order = ["XS", "S", "M", "L", "XL", "XXL", "XXXL"];
            return order.indexOf(a) - order.indexOf(b);
        });
    }, [products]);
    const colors = useMemo(() => {
        return [
            ...new Set(
                products
                    .flatMap(
                        (product) =>
                            product.variants?.map(
                                (variant) =>
                                    variant.color
                            ) || []
                    )
                    .filter(Boolean)
            ),
        ];
    }, [products]);

    const allPrices = useMemo(() => {
        return products.map((item) =>
            Number(
                item.discount_price ||
                item.base_price ||
                0
            )
        );
    }, [products]);

    const minPrice =
        allPrices.length > 0
            ? Math.min(...allPrices)
            : 0;

    const maxPrice =
        allPrices.length > 0
            ? Math.max(...allPrices)
            : 10000;

    useEffect(() => {
        let data = [...products];

        data = data.filter(
            (item) =>
                item.gender_section === selectedGender
        );

        if (selectedCategories.length > 0) {
            data = data.filter((item) =>
                selectedCategories.includes(
                    item.category?.name
                )
            );
        }

        if (selectedSizes.length > 0) {
            data = data.filter((product) =>
                product.variants?.some((variant) =>
                    selectedSizes.includes(
                        variant.size
                    )
                )
            );
        }

        data = data.filter((item) => {
            const price = Number(
                item.discount_price ||
                item.base_price ||
                0
            );

            return (
                price >= priceRange[0] &&
                price <= priceRange[1]
            );
        });

        if (sortBy === "low-high") {
            data.sort(
                (a, b) =>
                    Number(
                        a.discount_price ||
                        a.base_price
                    ) -
                    Number(
                        b.discount_price ||
                        b.base_price
                    )
            );
        }

        if (sortBy === "high-low") {
            data.sort(
                (a, b) =>
                    Number(
                        b.discount_price ||
                        b.base_price
                    ) -
                    Number(
                        a.discount_price ||
                        a.base_price
                    )
            );
        }
        if (selectedColors.length > 0) {
            data = data.filter((product) =>
                product.variants?.some(
                    (variant) =>
                        selectedColors.includes(
                            variant.color
                        )
                )
            );
        }

        setFilteredProducts(data);
    }, [
        products,
        selectedGender,
        selectedCategories,
        selectedSizes,
        selectedColors,
        priceRange,
        sortBy
    ]);


    const handleCategory =
        (category) => {
            if (
                selectedCategories.includes(
                    category
                )
            ) {
                setSelectedCategories(
                    selectedCategories.filter(
                        (item) =>
                            item !== category
                    )
                );
            } else {
                setSelectedCategories([
                    ...selectedCategories,
                    category,
                ]);
            }
        };

    const handleSize = (size) => {
        if (selectedSizes.includes(size)) {
            setSelectedSizes(
                selectedSizes.filter(
                    (item) => item !== size
                )
            );
        } else {
            setSelectedSizes([
                ...selectedSizes,
                size,
            ]);
        }
    };
    const handleColor = (color) => {
        if (
            selectedColors.includes(
                color
            )
        ) {
            setSelectedColors(
                selectedColors.filter(
                    (item) =>
                        item !== color
                )
            );
        } else {
            setSelectedColors([
                ...selectedColors,
                color,
            ]);
        }
    };

    const addWishlist = async (productId) => {
        const token = localStorage.getItem("token");

        if (!token || token === "null" || token === "undefined") {
            navigate("/login");
            return;
        }

        try {
            const response = await postData("/user/wishlist", {
                product_id: productId,
            });

            // Token is invalid or expired
            if (
                response?.success === false &&
                response?.message === "Invalid or expired token"
            ) {
                localStorage.removeItem("token");
                navigate("/login");
                return;
            }

            if (response?.success) {
                setWishlist((prev) =>
                    prev.includes(productId)
                        ? prev.filter((id) => id !== productId)
                        : [...prev, productId]
                );

                setSnackbarMessage(
                    response?.message || "Added to wishlist successfully"
                );
                setSnackbarOpen(true);
            } else {
                setSnackbarMessage(response?.message || "Something went wrong");
                setSnackbarOpen(true);
            }
        } catch (error) {
            console.error(error);

            
                localStorage.removeItem("token");
                navigate("/login");
                
            

            setSnackbarMessage("Something went wrong");
            setSnackbarOpen(true);
        }
    };

    return (
        <Container
            maxWidth="xl"
            sx={{
                py: 4,
            }}
        >
            <Typography
                sx={{
                    fontSize: 13,
                    color: "#777",
                    mb: 2,
                    textAlign: "left"
                }}
            >
                Home &gt;{" "}
                {selectedGender}
            </Typography>

            <Typography
                sx={{
                    fontFamily: "Roboto",
                    fontWeight: 500,
                    fontSize: {
                        xs: "26px",  // Mobile
                        sm: "30px",  // Small tablets
                        md: "36px",  // Tablets
                        lg: "40px",  // Desktop
                        xl: "40px",  // Large screens
                    },
                    lineHeight: {
                        xs: "34px",
                        sm: "38px",
                        md: "44px",
                        lg: "48px",
                    },
                    letterSpacing: 0,
                    color: "#B61333",
                    textAlign: "left",
                    display: "flex",
                    alignItems: "center",
                }}
            >
                Exquisite{" "}
                {selectedGender.charAt(0).toUpperCase() +
                    selectedGender.slice(1)}
            </Typography>

            <Typography
                sx={{
                    fontFamily: "Roboto",
                    fontWeight: 500,
                    fontSize: {
                        xs: "14px", // Mobile
                        sm: "15px", // Small tablets
                        md: "16px", // Tablets
                        lg: "18px", // Desktop
                        xl: "18px",
                    },
                    lineHeight: {
                        xs: "22px",
                        sm: "24px",
                        md: "26px",
                        lg: "28px",
                    },
                    letterSpacing: 0,
                    color: "#5B4040",
                    textAlign: "left",
                    mb: {
                        xs: 3,
                        sm: 4,
                        md: 5,
                    },
                }}
            >
                Discover a curated collection of traditional weaves and contemporary
                silhouettes, celebrating the timeless elegance of the Indian saree.
            </Typography>

            <Box
                sx={{
                    display: "flex",
                    gap: 4,
                    flexDirection: { xs: "column", md: "row" },
                }}
            >
                <Box
                    sx={{
                        width: { xs: "100%", md: 280 },
                        flexShrink: 0,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-start",
                    }}
                >
                    {/* GENDER */}
                    <Typography
                        sx={{
                            fontWeight: 700,
                            mb: 2,
                            width: "100%",
                            textAlign: "left",
                        }}
                    >
                        GENDER
                    </Typography>

                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "flex-start",
                            gap: 0.5,
                            width: "100%",
                        }}
                    >
                        {genders.map((gender) => (
                            <FormControlLabel
                                key={gender}
                                control={
                                    <Checkbox
                                        size="small"
                                        checked={selectedGender === gender}
                                        onChange={() => {
                                            setSelectedGender(gender);
                                            setSelectedCategories([]);
                                        }}
                                        sx={{
                                            color: "#999",
                                            "&.Mui-checked": {
                                                color: "#C41E3A",
                                            },
                                        }}
                                    />
                                }
                                label={
                                    <Typography
                                        sx={{
                                            fontSize: "14px",
                                            color: "#333",
                                            textTransform: "capitalize",
                                        }}
                                    >
                                        {gender}
                                    </Typography>
                                }
                                sx={{
                                    m: 0,
                                    width: "100%",
                                    justifyContent: "flex-start",
                                }}
                            />
                        ))}
                    </Box>

                    <Divider sx={{ my: 3, width: "100%" }} />

                    {/* CATEGORY */}
                    <Typography
                        sx={{
                            fontWeight: 700,
                            mb: 2,
                            width: "100%",
                            textAlign: "left",
                        }}
                    >
                        CATEGORY
                    </Typography>

                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "flex-start",
                            gap: 0.5,
                            width: "100%",
                        }}
                    >
                        {categories.map((category) => (
                            <FormControlLabel
                                key={category}
                                control={
                                    <Checkbox
                                        size="small"
                                        checked={selectedCategories.includes(category)}
                                        onChange={() => handleCategory(category)}
                                        sx={{
                                            color: "#999",
                                            "&.Mui-checked": {
                                                color: "#C41E3A",
                                            },
                                        }}
                                    />
                                }
                                label={
                                    <Typography
                                        sx={{
                                            fontSize: "14px",
                                            color: "#333",
                                        }}
                                    >
                                        {category}
                                    </Typography>
                                }
                                sx={{
                                    m: 0,
                                    width: "100%",
                                    justifyContent: "flex-start",
                                }}
                            />
                        ))}
                    </Box>

                    <Divider sx={{ my: 3, width: "100%" }} />

                    {/* SIZE */}
                    <Typography
                        sx={{
                            fontWeight: 700,
                            mb: 2,
                            width: "100%",
                            textAlign: "left",
                        }}
                    >
                        SIZE
                    </Typography>

                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "flex-start",
                            gap: 0.5,
                            width: "100%",
                        }}
                    >
                        {sizes.map((size) => (
                            <FormControlLabel
                                key={size}
                                control={
                                    <Checkbox
                                        size="small"
                                        checked={selectedSizes.includes(size)}
                                        onChange={() => handleSize(size)}
                                        sx={{
                                            color: "#999",
                                            "&.Mui-checked": {
                                                color: "#C41E3A",
                                            },
                                        }}
                                    />
                                }
                                label={
                                    <Typography
                                        sx={{
                                            fontSize: "14px",
                                            color: "#333",
                                        }}
                                    >
                                        {size}
                                    </Typography>
                                }
                                sx={{
                                    m: 0,
                                    width: "100%",
                                    justifyContent: "flex-start",
                                }}
                            />
                        ))}
                    </Box>

                    <Divider sx={{ my: 3, width: "100%" }} />

                    {/* COLOR */}
                    <Typography
                        sx={{
                            fontWeight: 700,
                            mb: 2,
                            width: "100%",
                            textAlign: "left",
                        }}
                    >
                        COLOR
                    </Typography>

                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "flex-start",
                            gap: 0.5,
                            width: "100%",
                        }}
                    >
                        {colors.map((color) => (
                            <FormControlLabel
                                key={color}
                                control={
                                    <Checkbox
                                        checked={selectedColors.includes(color)}
                                        onChange={() => handleColor(color)}
                                        sx={{
                                            color: "#999",
                                            "&.Mui-checked": {
                                                color: "#C41E3A",
                                            },
                                        }}
                                    />
                                }
                                label={
                                    <Typography
                                        sx={{
                                            fontSize: "14px",
                                            color: "#333",
                                        }}
                                    >
                                        {color}
                                    </Typography>
                                }
                                sx={{
                                    m: 0,
                                    width: "100%",
                                    justifyContent: "flex-start",
                                }}
                            />
                        ))}
                    </Box>

                    <Divider sx={{ my: 3, width: "100%" }} />

                    {/* PRICE */}
                    <Typography
                        sx={{
                            fontWeight: 700,
                            mb: 2,
                            width: "100%",
                            textAlign: "left",
                        }}
                    >
                        PRICE
                    </Typography>

                    <Box sx={{ width: "100%" }}>
                        <Slider
                            value={priceRange}
                            min={minPrice}
                            max={maxPrice}
                            step={100}
                            valueLabelDisplay="auto"
                            onChange={(e, value) => setPriceRange(value)}
                        />

                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                width: "100%",
                            }}
                        >
                            <Typography>
                                ₹{priceRange[0].toLocaleString("en-IN")}
                            </Typography>

                            <Typography>
                                ₹{priceRange[1].toLocaleString("en-IN")}
                            </Typography>
                        </Box>
                    </Box>
                </Box>

                <Box flex={1}>
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "flex-end",
                            alignItems: "center",
                            gap: 2,
                            mb: 3,
                            flexWrap: "wrap",
                        }}
                    >
                        <Typography
                            sx={{
                                fontFamily: "Roboto",
                                fontWeight: 500,
                                fontSize: {
                                    xs: "13px",
                                    md: "14px",
                                },
                                color: "#5B4040",
                            }}
                        >
                            Showing 1-
                            {Math.min(visibleCount, filteredProducts.length)} of{" "}
                            {filteredProducts.length} items
                        </Typography>

                        <Select
                            size="small"
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            sx={{
                                minWidth: 180,
                            }}
                        >
                            <MenuItem value="featured">Featured</MenuItem>

                            <MenuItem value="low-high">
                                Price Low → High
                            </MenuItem>

                            <MenuItem value="high-low">
                                Price High → Low
                            </MenuItem>
                        </Select>
                    </Box>

                    <Grid
                        container
                        spacing={3}
                    >
                        {filteredProducts
                            .slice(
                                0,
                                visibleCount
                            )
                            .map(
                                (
                                    product
                                ) => {
                                    const price = product.variants?.[0]?.price || product.discount_price || product.base_price;
                                    return (
                                        <Grid size={{ xs: 12, md: 4, sm: 4, lg: 3 }}

                                            key={product.id}
                                        >
                                            <Card
                                                elevation={0}
                                                onClick={() => handleProductClick(product)}
                                                sx={{
                                                    position: "relative",
                                                    borderRadius: 0,
                                                    cursor: "pointer",
                                                    transition: "0.3s",
                                                    "&:hover": {
                                                        transform: "translateY(-2px)",
                                                    },
                                                }}
                                            >
                                                <IconButton
                                                    onClick={(e) => {
                                                        e.stopPropagation(); // Prevent card navigation
                                                        addWishlist(product.id);
                                                    }}
                                                    sx={{
                                                        position: "absolute",
                                                        top: 10,
                                                        right: 10,
                                                        background: "#fff",
                                                        zIndex: 2,
                                                    }}
                                                >
                                                    {wishlist.includes(product.id) ? (
                                                        <FavoriteIcon
                                                            sx={{
                                                                color: "#E91E63",
                                                            }}
                                                        />
                                                    ) : (
                                                        <FavoriteBorderIcon />
                                                    )}
                                                </IconButton>

                                                <CardMedia
                                                    component="img"
                                                    image={
                                                        product.main_image_url ||
                                                        product.images?.[0]?.image_url
                                                    }
                                                    alt={product.name}
                                                    sx={{
                                                        height: 320,
                                                        width: "100%",
                                                        objectFit: "cover",
                                                    }}
                                                />

                                                <CardContent
                                                    sx={{
                                                        px: 0,
                                                        textAlign: "left",
                                                    }}
                                                >
                                                    <Typography
                                                        sx={{
                                                            fontFamily: "Roboto",
                                                            fontWeight: 500,
                                                            fontSize: {
                                                                xs: "13px",
                                                                sm: "13px",
                                                                md: "14px",
                                                                lg: "14px",
                                                            },
                                                            lineHeight: {
                                                                xs: "18px",
                                                                sm: "19px",
                                                                md: "20px",
                                                            },
                                                            letterSpacing: "0.7px",
                                                            color: "#1B1C1C",
                                                            textAlign: "left",
                                                        }}
                                                    >
                                                        {product.name}
                                                    </Typography>

                                                    <Typography
                                                        sx={{
                                                            fontFamily: "Roboto",
                                                            fontWeight: 500,
                                                            fontSize: {
                                                                xs: "11px",
                                                                sm: "11px",
                                                                md: "12px",
                                                                lg: "12px",
                                                            },
                                                            lineHeight: {
                                                                xs: "15px",
                                                                sm: "15px",
                                                                md: "16px",
                                                                lg: "16px",
                                                            },
                                                            letterSpacing: "0.24px",
                                                            color: "#5B4040",
                                                            textAlign: "left",
                                                            mt: 0.5,
                                                        }}
                                                    >
                                                        {product.category?.name}
                                                    </Typography>

                                                    <Typography
                                                        sx={{
                                                            fontFamily: "Roboto",
                                                            fontWeight: 500,
                                                            fontSize: {
                                                                xs: "16px", // Mobile
                                                                sm: "17px", // Small tablets
                                                                md: "18px", // Tablets & Desktop
                                                                lg: "18px",
                                                            },
                                                            lineHeight: {
                                                                xs: "24px",
                                                                sm: "26px",
                                                                md: "28px",
                                                                lg: "28px",
                                                            },
                                                            letterSpacing: "0px",
                                                            color: "#B61333",
                                                            textAlign: "left",
                                                            mt: 1,
                                                        }}
                                                    >
                                                        ₹{Number(product.discount_price).toLocaleString("en-IN")}
                                                    </Typography>
                                                </CardContent>
                                            </Card>
                                        </Grid>
                                    )
                                })}
                    </Grid>

                    {visibleCount <
                        filteredProducts.length && (
                            <Box
                                textAlign="center"
                                mt={5}
                            >
                                <Button
                                    variant="contained"
                                    endIcon={
                                        <KeyboardArrowDownIcon />
                                    }
                                    onClick={() =>
                                        setVisibleCount(
                                            (
                                                prev
                                            ) =>
                                                prev +
                                                12
                                        )
                                    }
                                    sx={{
                                        bgcolor:
                                            "#111",
                                        px: 5,
                                    }}
                                >
                                    LOAD MORE
                                </Button>
                            </Box>
                        )}
                </Box>
            </Box>
            <Dialog
                open={loginDialogOpen}
                onClose={() =>
                    setLoginDialogOpen(false)
                }
            >
                <DialogTitle>
                    Login Required
                </DialogTitle>

                <DialogContent>
                    <Typography>
                        Please login first to add
                        products to your wishlist.
                    </Typography>
                </DialogContent>

                <DialogActions>
                    <Button
                        onClick={() =>
                            setLoginDialogOpen(false)
                        }
                    >
                        Cancel
                    </Button>

                    <Button
                        variant="contained"
                        onClick={() => {
                            setLoginDialogOpen(false);
                            window.location.href =
                                "/login";
                        }}
                    >
                        Login
                    </Button>
                </DialogActions>
            </Dialog>
            <Snackbar
                open={snackbarOpen}
                autoHideDuration={3000}
                onClose={() =>
                    setSnackbarOpen(false)
                }
                anchorOrigin={{
                    vertical: "top",
                    horizontal: "right",
                }}
            >
                <Alert
                    severity="success"
                    variant="filled"
                    onClose={() =>
                        setSnackbarOpen(false)
                    }
                >
                    {snackbarMessage}
                </Alert>
            </Snackbar>
        </Container>
    );
}