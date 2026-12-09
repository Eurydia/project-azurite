import SchoolIcon from "@mui/icons-material/School";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { FC } from "react";
import { BlogCard } from "#/components/blog/blog-card";
import { ExternalLinkAnchor } from "#/components/ui/external-link-anchor";

export const Project$Edu$MotionViz: FC = () => {
  return (
    <BlogCard
      icon={<SchoolIcon />}
      labelSecondary={`July 2026\u2013August 2026`}
      labelPrimary="Department of Sciences, Ayutthaya Witthayalai School"
    >
      <Stack spacing={2.5}>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>
          Motion Lab
        </Typography>
        <Typography
          sx={{ fontStyle: "italic" }}
          color="textDisabled"
          variant="subtitle2"
        >
          Commissionwork
        </Typography>
        <Typography color="textSecondary">
          This lab helps students of AYW understand different motion types in
          physics by letting them explore and tweak different parameters. It
          spports linear motion, circular motion, projectile motion and simple
          harmornic motion. The simulation runs entirely on the browser and the
          animations are powered by React Spring.
        </Typography>
        <Stack
          sx={{ alignItems: "flex-start", justifyContent: "flex-start" }}
          spacing={1.5}
          direction={"row"}
        >
          <ExternalLinkAnchor href="https://motionviz.eurydia.work">
            See the work
          </ExternalLinkAnchor>
          <ExternalLinkAnchor href="https://github.com/Eurydia/project-simple-motion-visualizer">
            See the repo
          </ExternalLinkAnchor>
        </Stack>
      </Stack>
    </BlogCard>
  );
};
