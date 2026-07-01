import { toast } from 'sonner';

export const notify = {
  ok: (message) => toast.success(message || 'Success!'),
  err: (message) => toast.error(message || 'Error!'),
  info: (message) => toast.info(message || 'Info'),
  loading: (message) => toast.loading(message || 'Loading...'),
};
