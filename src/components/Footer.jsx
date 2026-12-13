import { Box, Typography } from '@mui/material';

function Footer() {
  return (
    <Box component="footer" className="site-footer">
      <div className="site-footer__inner">
        <Typography>&copy; 2026 Учебный проект. Все права защищены.</Typography>
        <Typography>Дисциплина: Фронтенд и бэкенд разработка</Typography>
      </div>
    </Box>
  );
}

export default Footer;
