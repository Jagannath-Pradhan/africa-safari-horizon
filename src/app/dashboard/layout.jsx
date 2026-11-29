// import DashboardLayout from '@/components/layout/DashboardLayout'

// export default function Layout({
//   children,
// }) {
//   return (
//     <DashboardLayout>
//       {children}
//     </DashboardLayout>
//   )
// }



import { requireAdmin } from '@/lib/auth'
import DashboardLayout from '@/components/layout/DashboardLayout'

export default async function DashboardRootLayout({ children }) {
  const admin = await requireAdmin()

  return (
    <DashboardLayout user={admin}>
      {children}
    </DashboardLayout>
  )
}
