import SchoolIcon from "@mui/icons-material/School";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { FC } from "react";
import { BlogCard } from "#/components/blog/blog-card";
import { ExternalLinkAnchor } from "#/components/ui/external-link-anchor";
import Box from "@mui/material/Box";

export const Project$Edu$StatViz: FC = () => {
  return (
    <BlogCard
      icon={<SchoolIcon />}
      labelPrimary="Department of Mathematics, Ayutthaya Witthayalai School"
      labelSecondary={"June 2025\u{2013}August 2026"}
    >
      <Stack spacing={2.5}>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>
          Statistics Explorer
        </Typography>
        <Typography
          variant="subtitle2"
          color="textDisabled"
          sx={{ fontStyle: "italic" }}
        >
          Commissionwork
        </Typography>
        <Typography color="textSecondary">
          Designed to help students of AYW in the Introduction to Statistics
          course. We accomplish this by implementing a built-in step-by-step
          calculation of each statistical measure as well as visualization for
          visual learners. This way, students can see exactly how we compute and
          what the outcome of each step looks like.
        </Typography>
        <Box>
          <ExternalLinkAnchor href="https://statviz.eurydia.work">
            See the work
          </ExternalLinkAnchor>
        </Box>
      </Stack>
    </BlogCard>
  );
};
