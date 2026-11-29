import Sidebar from './Sidebar'
import Header from './Header'

// export default function DashboardLayout({
//   children,
// }) {
//   return (
//     <div className="flex min-h-screen">
//       <Sidebar />

//       <div className="flex-1 flex flex-col">
//         <Header />

//         <main className="flex-1 bg-slate-100 p-6">
//           {children}
//         </main>
//       </div>
//     </div>
//   )
// }




export default function DashboardLayout({ children, user }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar user={user} />

      <div className="min-w-0 flex-1">
        <Header user={user} />

        <main>{children}</main>
      </div>
    </div>
  )
}