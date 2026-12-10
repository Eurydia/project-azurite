import SchoolIcon from "@mui/icons-material/School";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { FC } from "react";
import { BlogCard } from "#/components/blog/blog-card";
import { ExternalLinkAnchor } from "#/components/ui/external-link-anchor";

// const __Content: FC = () => {
//   return (
//     <Container maxWidth="md">
//       <Stack spacing={4}>
//         <Typography variant="h3" sx={{ fontWeight: 700 }}>
//           Geometric Transformation Visualizer
//         </Typography>
//         <Typography>
//           I have developed this project as a part of a suite of educational
//           tools for Ayutthaya Witthayalai Scholl (AYW). This project was one of
//           the two initial requests made by the Department of Mathematics. This
//           project was a lot more fun to build.
//         </Typography>
//         <ZoomableImage src={translationImageUrl} />
//         <Typography>
//           The bread and butter of this project is the integration with Desmos.
//           The project supports three types of transformation on a 2D plane;
//           translation, rotation and reflection. The underlying implementation
//           uses a similar pattern.
//         </Typography>
//         <Typography>
//           We accept the user input, we apply some validation and clean up the
//           data to make sure that it is valid. Then, we take these data and
//           create a lot of Desmos expressions under the hood. These Desmos
//           expressions are the boundary between our application and Desmos. All
//           we need to do now is to display the Desmos graph itself and we are
//           ready.
//         </Typography>
//         <Typography>
//           There are a lot of magic and workaround to ensure that the
//           expressions, the graph and the user data stay in sync. But in the end,
//           the project turned out even better than I imagined.
//         </Typography>
//       </Stack>
//     </Container>
//   );
// };

export const Project$Edu$GeoTransViz: FC = () => {
  return (
    <BlogCard
      icon={<SchoolIcon />}
      labelPrimary="Department of Mathematics, Ayutthaya Witthayalai School"
      labelSecondary={"June 2025\u{2013}July 2026"}
    >
      <Stack spacing={2.5}>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>
          Geometric Transformation Lab
        </Typography>
        <Typography
          variant="subtitle2"
          color="textDisabled"
          sx={{ fontStyle: "italic" }}
        >
          Commissionwork
        </Typography>
        <Typography color="textSecondary">
          This project has been commissioned by Ayutthaya Witthayalai School.
          The requirements were simple, so I have had a lot of opportunity to
          refine and playaround with the execution. The topic this project is
          for mainly concerns with the 2D geometric transformation, so it was
          very important to me to pick the right graphing library as the
          backbone for this project (I chose Desmos).
        </Typography>
        <Typography color="textSecondary">
          The project includes a lab for translation, rotation around a point,
          and reflection. Each lab has their own configuration settings so
          students can play around and test their curiosity.
        </Typography>
      </Stack>
      <Stack
        sx={{ alignItems: "flex-start", justifyContent: "flex-start" }}
        spacing={1.5}
        direction={"row"}
      >
        <ExternalLinkAnchor href="https://geotransviz.eurydia.work">
          See the work
        </ExternalLinkAnchor>
        <ExternalLinkAnchor href="https://github.com/Eurydia/project-geometric-transformation-explorer">
          See the code
        </ExternalLinkAnchor>
      </Stack>
    </BlogCard>
  );
};
