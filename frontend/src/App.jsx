import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import AppLayout from './layouts/AppLayout'
import { ToastContainer } from './components/Toast'
import Dashboard from './pages/Dashboard'
import Calendar from './pages/Calendar'
import Guests from './pages/Guests'
import FoliosList from './pages/FoliosList'
import FolioPage from './pages/Folio'
import POS from './pages/POS'
import Activities from './pages/Activities'
import Housekeeping from './pages/Housekeeping'
import Finance from './pages/Finance'
import Settings from './pages/Settings'
import Users from './pages/Users'
import Rooms from './pages/Rooms'
import Reports from './pages/Reports'
import SiteApp from './site/SiteApp'
import StayApp from './stay/StayApp'
import { ONLY_SLUG } from './stay/lodges'

// A single-lodge pitch build opens straight on that lodge's website.
if (ONLY_SLUG && typeof window !== 'undefined' && window.location.pathname === '/') window.history.replaceState(null, '', `/stay/${ONLY_SLUG}`)

function RoleDefaultRedirect() {
  const { user } = useAuth()
  const role = user?.role
  if (role === 'pos') return <Navigate to="/pos" replace />
  if (role === 'guide') return <Navigate to="/activities" replace />
  if (role === 'housekeeping') return <Navigate to="/rooms" replace />
  return <Navigate to="/dashboard" replace />
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Demo: no login or sign-up — straight into the app */}
          <Route path="/login" element={<Navigate to="/dashboard" replace />} />
          <Route path="/accept-invite" element={<Navigate to="/dashboard" replace />} />

          {/* Public guest website for the demo lodge (shares the same in-browser data) */}
          <Route path="/site/*" element={<SiteApp />} />

          {/* Pitch websites for prospect lodges: one page per lodge, same in-browser data as the dashboard */}
          <Route path="/stay" element={<Navigate to={`/stay/${ONLY_SLUG || 'sample'}`} replace />} />
          <Route path="/stay/:slug" element={<StayApp />} />
          <Route path="/stay/:slug/contact" element={<StayApp page="contact" />} />
          <Route path="/stay/:slug/rooms" element={<StayApp page="rooms" />} />
          <Route path="/stay/:slug/rooms/:room" element={<StayApp page="rooms" />} />

          {/* Authenticated app shell */}
          <Route path="/" element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
            <Route index element={<RoleDefaultRedirect />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="guests" element={<Guests />} />
            <Route path="calendar" element={<Calendar />} />
            <Route path="rooms" element={
              <ProtectedRoute roles={['admin', 'frontdesk', 'housekeeping', 'viewer']}>
                <Rooms />
              </ProtectedRoute>
            } />
            <Route path="folios" element={<FoliosList />} />
            <Route path="folios/:id" element={<FolioPage />} />
            <Route path="settings" element={<Settings />} />
            <Route path="pos" element={
              <ProtectedRoute roles={['admin', 'frontdesk', 'pos', 'viewer']}>
                <POS />
              </ProtectedRoute>
            } />
            <Route path="activities" element={
              <ProtectedRoute roles={['admin', 'frontdesk', 'guide', 'viewer']}>
                <Activities />
              </ProtectedRoute>
            } />
            <Route path="housekeeping" element={
              <ProtectedRoute roles={['admin', 'housekeeping', 'viewer']}>
                <Housekeeping />
              </ProtectedRoute>
            } />
            <Route path="finance" element={
              <ProtectedRoute roles={['admin', 'frontdesk', 'viewer']}>
                <Finance />
              </ProtectedRoute>
            } />
            <Route path="reports" element={
              <ProtectedRoute roles={['admin', 'frontdesk', 'viewer']}>
                <Reports />
              </ProtectedRoute>
            } />
            <Route path="users" element={
              <ProtectedRoute roles={['admin']}>
                <Users />
              </ProtectedRoute>
            } />
          </Route>

          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </AuthProvider>
  )
}
