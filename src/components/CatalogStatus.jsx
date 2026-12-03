import { Alert, Button, LinearProgress } from '@mui/material';

export default function CatalogStatus({ status, onRetry }) {
  if (status === 'loading') {
    return <div className="stack" role="status"><p>Загружаем каталог…</p><LinearProgress aria-label="Загрузка каталога" /></div>;
  }
  if (status === 'error') {
    return (
      <Alert severity="error" action={<Button color="inherit" size="small" onClick={onRetry}>Повторить</Button>}>
        Не удалось загрузить каталог.
      </Alert>
    );
  }
  return null;
}
