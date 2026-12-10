import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Sidebar from './components/Sidebar'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Products from './pages/Products'
import Sales from './pages/Sales'
import Settings from './pages/Settings'
import SignIn from './pages/SignIn'
import Accounts from './pages/Accounts'

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/signin" element={<SignIn />} />

          <Route
            path="/*"
            element={
              <ProtectedRoute>
                <div className="flex bg-opaque font-custom overflow-hidden">
                  <Sidebar />
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/menu" element={<Menu />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/sales" element={<Sales />} />
                    <Route path="/settings" element={<Settings />} />
                    <Route path="/accounts" element={<Accounts />} />
                  </Routes>
                </div>
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
