import SchoolIcon from "@mui/icons-material/School";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { FC } from "react";
import { BlogCard } from "#/components/blog/blog-card";
import { ExternalLinkAnchor } from "#/components/ui/external-link-anchor";

export const Project$Gem$Ametrine: FC = () => {
  return (
    <BlogCard
      icon={<SchoolIcon />}
      labelSecondary={"June 2026\u{2013}July 2026"}
      labelPrimary="Eötvös Loránd University"
    >
      <Stack spacing={2.5}>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>
          Bulk Editor for LaTeX Documents
        </Typography>
        <Typography color="textSecondary">
          This project was a little gift for Prof. Zsófia Harrison-Juhász of the
          Department of Computer Algebra at ELTE Faculty of Informatics. I have
          worked with Professor Zsófia a lot during my Bachelor degree. When she
          talked to me about her problem with editing multiple TeX documents, I
          just had to step in.
        </Typography>
        <Typography color="textSecondary">
          The heart of this project is the ability to substitute placeholder
          pieces of text in a TeX document with a dyanmic one. If multiple TeX
          documents contain the same placeholder, they can be substituted all at
          once. This tailor-made piece of software was token of appreciation for
          her!
        </Typography>
      </Stack>
      <Stack
        sx={{ alignItems: "flex-start", justifyContent: "flex-start" }}
        spacing={1.5}
        direction={"row"}
      >
        <ExternalLinkAnchor
          href={"https://github.com/Eurydia/project-ametrine"}
        >
          See the repo
        </ExternalLinkAnchor>
      </Stack>
    </BlogCard>
  );
};
