import { AppHeader } from '@/widgets/app-header';
import { AppSidebar } from '@/widgets/app-sidebar';

/** Frame of the (dashboard) routes: sidebar on the left, header and the screen on the right. */
export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className='flex min-h-svh'>
      <AppSidebar />
      <div className='flex min-w-0 flex-1 flex-col'>
        <AppHeader />
        <main className='flex-1 p-6'>{children}</main>
      </div>
    </div>
  );
}
