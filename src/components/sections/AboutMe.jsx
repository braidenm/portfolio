import React from 'react';
import { Box, Container, Grid, Typography } from '@mui/material';
import { Groups, School, WorkspacePremium } from '@mui/icons-material';
import SectionContainer from '../common/SectionContainer';
import { education, certifications, experience, personalInfo } from '../../data/personalInfo';

const background = [
  { icon: Groups, value: '7+ years', label: 'multi-unit retail management before engineering' },
  { icon: School, value: 'B.S.', label: `Business Management, ${education.wgu.name}` },
  {
    icon: WorkspacePremium,
    value: 'Java + Project+',
    label: `${certifications.javaOracle.name} and ${certifications.comptia.name}`,
  },
];

const AboutMe = () => (
  <SectionContainer id="about" sx={{ background: 'linear-gradient(180deg, #EDF3FA 0%, #FFFFFF 22%, #FFFFFF 100%)' }}>
    <Container maxWidth="lg">
      <Grid container spacing={{ xs: 4, md: 8 }} sx={{ alignItems: 'flex-start' }}>
        <Grid size={{ xs: 12, md: 5 }}>
          <Typography component="p" sx={{ color: 'secondary.main', fontWeight: 700, letterSpacing: 0, textTransform: 'uppercase' }}>
            About
          </Typography>
          <Typography variant="h3" component="h2" sx={{ mt: 1.5, mb: 3, maxWidth: 520 }}>
            Background and experience
          </Typography>
        </Grid>
        <Grid size={{ xs: 12, md: 7 }}>
          <Typography variant="h6" component="p" sx={{ color: 'text.primary', lineHeight: 1.65 }}>
            {personalInfo.aboutMe}
          </Typography>
          <Typography variant="body1" sx={{ mt: 2, color: 'text.secondary', lineHeight: 1.75 }}>
            {experience.description}
          </Typography>
        </Grid>
      </Grid>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' },
          gap: 2,
          mt: 7,
        }}
      >
        {background.map((item) => (
          <Box key={item.value} sx={{ py: 3, pr: 3, borderTop: 1, borderColor: 'divider' }}>
            <item.icon aria-hidden sx={{ color: 'primary.main', mb: 2 }} />
            <Typography component="strong" variant="h6" sx={{ display: 'block', fontWeight: 700 }}>
              {item.value}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
              {item.label}
            </Typography>
          </Box>
        ))}
      </Box>
    </Container>
  </SectionContainer>
);

export default AboutMe;
