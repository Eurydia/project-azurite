import SelfImprovementIcon from "@mui/icons-material/SelfImprovement";

import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { FC } from "react";
import { BlogCard } from "#/components/blog/blog-card";
import { ExternalLinkAnchor } from "#/components/ui/external-link-anchor";

export const Project$Gem$Andalusite: FC = () => {
  return (
    <BlogCard
      icon={<SelfImprovementIcon />}
      labelSecondary={"May 2026\u{2013}June 2026"}
      labelPrimary="Eötvös Loránd University"
    >
      <Stack spacing={2.5}>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>
          Real-time Yoga Form Correction
        </Typography>
        <Typography
          variant="subtitle2"
          color="textDisabled"
          sx={{ fontStyle: "italic" }}
        >
          Proof of Concept
        </Typography>
        <Typography color="textSecondary">
          This project was very different from what I normally do (as a
          fullstack developer). I was also drawn to Rust because of its syntax.
          I also loved how Rust force you to be precise. If that was not enough,
          Tauri is a Desktop application framework that lets you use web
          technologies for your desktop apps.
        </Typography>
        <Typography color="textSecondary">
          Naturally, I have got to try out this stack somehow so I came up with
          this project. The idea was to try to embed an image recognition model
          (YOLOv11) along with a rumtime (ONNX) in a single app. The end result
          was a fully-local yoga form detection. Super fun project to work on!
        </Typography>
      </Stack>

      <Stack
        sx={{ alignItems: "flex-start", justifyContent: "flex-start" }}
        spacing={1.5}
        direction={"row"}
      >
        <ExternalLinkAnchor href="https://github.com/Eurydia/project-andalusite">
          See the repo
        </ExternalLinkAnchor>
      </Stack>
    </BlogCard>
  );
};
