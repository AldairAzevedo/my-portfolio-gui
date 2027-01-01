import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

interface PageHeadingProps {
  title: string;
  description: string;
}

export const PageHeading = ({ title, description }: PageHeadingProps) => (
  <Box sx={{ mb: 4 }}>
    <Typography component="h1" variant="h2">
      {title}
    </Typography>
    <Typography sx={{ mt: 1, maxWidth: "65ch", color: "text.secondary" }}>
      {description}
    </Typography>
  </Box>
);
