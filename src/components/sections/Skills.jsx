import React from 'react';
import { Box, Chip, Container, Grid, Stack, Typography } from '@mui/material';
import SectionContainer from '../common/SectionContainer';
import { skillGroups } from '../../data/skills';

const Skills = () => (
  <SectionContainer id="skills" sx={{ background: 'linear-gradient(180deg, #FFF8EC 0%, #EDF3FA 18%, #EDF3FA 100%)' }}>
    <Container maxWidth="lg">
      <Grid container spacing={{ xs: 3, md: 8 }} sx={{ alignItems: 'end', mb: 5 }}>
        <Grid size={{ xs: 12, md: 7 }}>
          <Typography
            component="p"
            sx={{ color: 'secondary.main', fontWeight: 700, letterSpacing: 0, textTransform: 'uppercase' }}
          >
            Technical skills
          </Typography>
          <Typography variant="h3" component="h2" sx={{ mt: 1.5 }}>
            Languages, tools, and systems
          </Typography>
        </Grid>
        <Grid size={{ xs: 12, md: 5 }}>
          <Typography color="text.secondary" sx={{ lineHeight: 1.7 }}>
            My strongest experience is in JVM backend and distributed systems, supported by practical
            frontend, cloud, delivery, and production operations work.
          </Typography>
        </Grid>
      </Grid>

      <Grid container spacing={2.5}>
        {skillGroups.map((group) => (
          <Grid size={{ xs: 12, sm: 6 }} key={group.name}>
            <Box
              sx={{
                height: '100%',
                py: 3,
                pr: 2,
                borderTop: 1,
                borderColor: 'divider',
              }}
            >
              <Typography variant="h6" component="h3" sx={{ mb: 2, fontWeight: 700 }}>
                {group.name}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>{group.description}</Typography>
              <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: 'wrap' }}>
                {group.skills.map((skill) => (
                  <Chip key={skill} label={skill} size="small" variant="outlined" />
                ))}
              </Stack>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Container>
  </SectionContainer>
);

export default Skills;
