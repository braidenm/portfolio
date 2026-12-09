import React from 'react';
import { Box, Button, Container, Grid, Typography } from '@mui/material';
import { GitHub } from '@mui/icons-material';
import SectionContainer from '../common/SectionContainer';
import ProjectCard from '../common/ProjectCard';
import { projects } from '../../data/projects';

const Projects = () => (
  <SectionContainer id="projects" sx={{ background: 'linear-gradient(180deg, #FFFFFF 0%, #EDF5F1 12%, #EDF5F1 100%)' }}>
    <Container maxWidth="lg">
      <Grid container spacing={{ xs: 3, md: 8 }} sx={{ alignItems: 'end', mb: 6 }}>
        <Grid size={{ xs: 12, md: 7 }}>
          <Typography component="p" sx={{ color: 'secondary.main', fontWeight: 700, letterSpacing: 0, textTransform: 'uppercase' }}>
            Personal engineering work
          </Typography>
          <Typography variant="h3" component="h2" sx={{ mt: 1.5 }}>
            Projects you can explore
          </Typography>
        </Grid>
        <Grid size={{ xs: 12, md: 5 }}>
          <Typography color="text.secondary" sx={{ lineHeight: 1.7 }}>
            Separate from my professional work, these projects show how I design, build, and operate
            software. Try the apps, follow one feature, or read the technical guides.
          </Typography>
        </Grid>
      </Grid>

      <Box role="list" aria-label="Selected projects">
        {projects.map((project) => (
          <Box
            key={project.id}
            role="listitem"
            sx={{ '&:not(:last-of-type)': { mb: 7 } }}
          >
            <ProjectCard project={project} />
          </Box>
        ))}
      </Box>

      <Box sx={{ mt: 5, textAlign: 'center' }}>
        <Button
          variant="text"
          href="https://github.com/braidenm"
          target="_blank"
          rel="noopener noreferrer"
          startIcon={<GitHub />}
        >
          View more on GitHub
        </Button>
      </Box>
    </Container>
  </SectionContainer>
);

export default Projects;
