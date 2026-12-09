import React, { useState, useEffect, useRef } from 'react';
import { Box, Button, Drawer, List, ListItem, ListItemButton, ListItemText, IconButton, useTheme, useMediaQuery } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { useLocation } from 'react-router';
import { NAV_ITEMS } from '../../utils/constants';
import { focusSection, isPlainNavigation } from '../../utils/sectionNavigation';

const Navigation = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const pendingSection = useRef(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const location = useLocation();

  useEffect(() => {
    if (location.pathname !== '/') return;
    const handleScroll = () => {
      const position = window.scrollY + 100;
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 10) {
        setActiveSection(NAV_ITEMS[NAV_ITEMS.length - 1].section);
        return;
      }
      const current = [...NAV_ITEMS].reverse().find((item) => {
        const element = document.getElementById(item.section);
        return element && element.getBoundingClientRect().top + window.scrollY <= position;
      });
      if (current) setActiveSection(current.section);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    handleScroll();
    return () => { window.removeEventListener('scroll', handleScroll); window.removeEventListener('resize', handleScroll); };
  }, [location.pathname]);

  useEffect(() => {
    if (location.pathname !== '/') return;
    const arrive = () => {
      const id = window.location.hash.slice(1);
      if (!pendingSection.current && NAV_ITEMS.some((item) => item.section === id)) focusSection(id);
    };
    arrive();
    window.addEventListener('hashchange', arrive);
    return () => window.removeEventListener('hashchange', arrive);
  }, [location.pathname]);

  const hrefFor = (section) => location.pathname === '/' ? '#' + section : '/#' + section;
  const drawer = (
    <Box sx={{ textAlign: 'center' }}>
      <List>
        {NAV_ITEMS.map((item) => (
          <ListItem key={item.section} disablePadding>
            <ListItemButton component="a" href={hrefFor(item.section)} onClick={(event) => {
              if (!isPlainNavigation(event)) return;
              pendingSection.current = item.section;
              setMobileOpen(false);
            }}
              aria-current={activeSection === item.section ? 'location' : undefined}
              sx={{ textAlign: 'center', minHeight: 48, color: activeSection === item.section ? 'primary.main' : 'inherit' }}>
              <ListItemText primary={item.label} slotProps={{ primary: { fontWeight: activeSection === item.section ? 700 : 400 } }} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return isMobile ? (
    <>
      <IconButton color="inherit" aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={mobileOpen} aria-controls="portfolio-mobile-navigation" onClick={() => setMobileOpen((open) => !open)} sx={{ color: 'white', minWidth: 44, minHeight: 44 }}><MenuIcon /></IconButton>
      <Drawer variant="temporary" open={mobileOpen} onClose={() => setMobileOpen(false)}
        ModalProps={{ keepMounted: true, disableRestoreFocus: Boolean(pendingSection.current) }}
        slotProps={{
          paper: { component: 'nav', id: 'portfolio-mobile-navigation', 'aria-label': 'Sections' },
          transition: { onExited: () => {
            const id = pendingSection.current;
            pendingSection.current = null;
            if (id) focusSection(id);
          } },
        }}
        sx={{ '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 240 } }}>{drawer}</Drawer>
    </>
  ) : (
    <Box component="nav" aria-label="Sections" sx={{ display: 'flex', gap: { md: 0.5, lg: 1 } }}>
      {NAV_ITEMS.map((item) => (
        <Button key={item.section} component="a" href={hrefFor(item.section)} onClick={(event) => {
          // Changed hashes arrive once through hashchange. Re-selecting this
          // section has no native event, so handle that case directly.
          if (isPlainNavigation(event) && location.pathname === '/' && window.location.hash === '#' + item.section) focusSection(item.section);
        }} aria-current={activeSection === item.section ? 'location' : undefined}
          sx={{ color: activeSection === item.section ? 'primary.light' : 'white', fontWeight: activeSection === item.section ? 700 : 400,
            minHeight: 44, px: { md: 1.25, lg: 3 }, '&:hover': { bgcolor: 'rgba(255,255,255,0.1)', color: 'primary.light' } }}>{item.label}</Button>
      ))}
    </Box>
  );
};

export default Navigation;
