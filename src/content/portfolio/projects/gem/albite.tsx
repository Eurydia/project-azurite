import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { FC } from "react";
import { BlogCard } from "#/components/blog/blog-card";
import { ExternalLinkAnchor } from "#/components/ui/external-link-anchor";

export const Project$Gem$Albite: FC = () => {
  return (
    <BlogCard
      labelSecondary={"October 2023\u{2013}December 2023"}
      labelPrimary=""
    >
      <Stack spacing={2.5}>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>
          Sorting Algorithm Lab
        </Typography>
        <Typography color="textSecondary">
          This was a very fun project I made when I as taking the Algorithm and
          Data structures II course. After I was introduced a new sorting
          algorithm, I try to implement it in this projects. Each sorting
          algorithm has 'breakpoints.' They mark an important event within each
          algorithm, such as when two elements are being swapped, when they have
          successfully been swapped, when two elements are being compared and so
          on. I have optimized these breakpoints further using generators to
          reduce memory usage of the initial rendering.
        </Typography>
        <Typography color="textSecondary">
          Also, I thought it would be cute to add pleasant musical scale during
          the sorting. This feature was an incredible addition that completes
          this project in my opinion.
        </Typography>
      </Stack>
      <Stack
        sx={{ alignItems: "flex-start", justifyContent: "flex-start" }}
        spacing={1.5}
        direction={"row"}
      >
        <ExternalLinkAnchor href="https://eurydia.github.io/project-albite/">
          See the work
        </ExternalLinkAnchor>
        <ExternalLinkAnchor href="https://github.com/eurydia/project-albite/">
          See the code
        </ExternalLinkAnchor>
      </Stack>
    </BlogCard>
  );
};
