import Box from "@mui/material/Box";

import { CryptoTicker } from "@/components/CryptoTicker";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";

const HomePage = () => (
  <Box component="main">
    <Hero />
    <CryptoTicker />
    <Footer />
  </Box>
);

export default HomePage;
