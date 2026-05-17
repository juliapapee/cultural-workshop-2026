import { RouterProvider } from 'react-router';
import { router } from './routes';
import { WorkshopProvider } from './context/WorkshopContext';

export default function App() {
  return (
    <WorkshopProvider>
      <RouterProvider router={router} />
    </WorkshopProvider>
  );
}
