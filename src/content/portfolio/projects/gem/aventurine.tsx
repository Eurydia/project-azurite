import PushPinIcon from "@mui/icons-material/PushPin";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { FC } from "react";
import { BlogCard } from "#/components/blog/blog-card";
import { ExternalLinkAnchor } from "#/components/ui/external-link-anchor";

export const Project$Gem$Aventurine: FC = () => {
  return (
    <BlogCard
      icon={<PushPinIcon />}
      labelSecondary={"November 2023\u{2013}July 2026"}
      labelPrimary="Eötvös Loránd University"
    >
      <Stack spacing={2.5}>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>
          Live Editor for Nassi–Shneiderman Diagrams
        </Typography>

        <Typography color="textSecondary">
          One of my very first project I have done during my Bachelor degree.
          Back then, I had to prepare "structograms" to submit along with my
          programming assignment. The problem was that your options were very
          limited when it came to making these diagrams. The simpliest and the
          most tedious solution was to just draw one by hand. If your assignment
          required multiple diagrams to explain it, then you better hope you
          start your assignment early.
        </Typography>

        <Typography color="textSecondary">
          As a CS student, I thought; there has got to be a better way to do
          this. So this project came to be. The whole point was to pass a pseudo
          C-like code in and get a beautiful, consistent diagram out. Under the
          hood, I had to develop my own lexer, parser as well as build an AST
          before the diagram is produced.
        </Typography>
        <Stack
          spacing={2}
          sx={{ alignItems: "center", flexWrap: "wrap" }}
          direction={"row"}
        >
          <ExternalLinkAnchor href="https://eurydia.github.io/project-aventurine/">
            See the work
          </ExternalLinkAnchor>
          <ExternalLinkAnchor href="https://github.com/eurydia/project-aventurine">
            See the code
          </ExternalLinkAnchor>
        </Stack>
      </Stack>
    </BlogCard>
  );
};
