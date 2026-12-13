import { Rating, Stack, Typography } from '@mui/material';

function ProductRating({ value }) {
  if (!Number.isFinite(value) || value < 0 || value > 5) {
    return <Typography color="text.secondary">Рейтинг пока отсутствует</Typography>;
  }

  return (
    <Stack spacing={0.5} sx={{ my: 1 }}>
      <Rating value={value} precision={0.1} readOnly
        getLabelText={(rating) => rating.toLocaleString('ru-RU') + ' из 5'} />
      <Typography variant="body2" color="text.secondary">
        Учебный рейтинг — {value.toLocaleString('ru-RU')} из 5
      </Typography>
    </Stack>
  );
}

export default ProductRating;
