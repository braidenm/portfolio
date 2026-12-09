import React from 'react';
import { Container, Grid, Typography } from '@mui/material';
import SectionContainer from '../common/SectionContainer';
import WorkHistoryCard from '../common/WorkHistoryCard';
import { workHistory } from '../../data/workHistory';

const WorkHistory = () => {
  return (
    <>
      <SectionContainer id="work-history" sx={{ bgcolor: '#FFFFFF' }}>
        <Container maxWidth="lg">
          <Grid container spacing={{ xs: 3, md: 8 }} sx={{ alignItems: 'end', mb: 6 }}>
            <Grid size={{ xs: 12, md: 7 }}>
              <Typography component="p" sx={{ color: 'secondary.main', fontWeight: 700, letterSpacing: 0, textTransform: 'uppercase' }}>
                Experience
              </Typography>
              <Typography variant="h3" component="h2" sx={{ mt: 1.5 }}>
                Professional experience
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 5 }}>
              <Typography color="text.secondary" sx={{ lineHeight: 1.7 }}>
                Cross-team delivery, shared engineering standards, and hands-on backend work.
                The examples below cover the decisions, collaboration, and production results.
              </Typography>
            </Grid>
          </Grid>

          <Grid container spacing={3} sx={{ justifyContent: 'center' }}>
            {workHistory.map((work) => (
              <Grid size={12} key={work.id}>
                <WorkHistoryCard work={work} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </SectionContainer>
    </>
  );
};

export default WorkHistory;
