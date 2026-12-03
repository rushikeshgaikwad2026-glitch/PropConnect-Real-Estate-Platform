import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { AppShell } from './components/layout/AppShell';
import { NAVIGATION_ITEMS } from './config/navigation';
import { AuthProvider } from './context/AuthContext';
import { DashboardPage } from './pages/DashboardPage';
import { LoginPage } from './pages/LoginPage';
import { ModulePreviewPage } from './pages/ModulePreviewPage';
import { OwnerDetailsPage } from './pages/owners/OwnerDetailsPage';
import { OwnerFormPage } from './pages/owners/OwnerFormPage';
import { OwnerListPage } from './pages/owners/OwnerListPage';
import { PropertyDetailsPage } from './pages/properties/PropertyDetailsPage';
import { PropertyFormPage } from './pages/properties/PropertyFormPage';
import { PropertyImagesPage } from './pages/properties/PropertyImagesPage';
import { PropertyListPage } from './pages/properties/PropertyListPage';

export function App() {
  const moduleRoutes = NAVIGATION_ITEMS.filter(
    (item) =>
      item.path !== '/dashboard' &&
      item.path !== '/properties' &&
      item.path !== '/owners',
  );

  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute requiredPermission="dashboard.view">
                <AppShell>
                  <DashboardPage />
                </AppShell>
              </ProtectedRoute>
            }
          />

          <Route
            path="/properties"
            element={
              <ProtectedRoute requiredPermission="property.read">
                <AppShell>
                  <PropertyListPage />
                </AppShell>
              </ProtectedRoute>
            }
          />
          <Route
            path="/properties/new"
            element={
              <ProtectedRoute requiredPermission="property.create">
                <AppShell>
                  <PropertyFormPage mode="create" />
                </AppShell>
              </ProtectedRoute>
            }
          />
          <Route
            path="/properties/:id"
            element={
              <ProtectedRoute requiredPermission="property.read">
                <AppShell>
                  <PropertyDetailsPage />
                </AppShell>
              </ProtectedRoute>
            }
          />
          <Route
            path="/properties/:id/edit"
            element={
              <ProtectedRoute requiredPermission="property.update">
                <AppShell>
                  <PropertyFormPage mode="edit" />
                </AppShell>
              </ProtectedRoute>
            }
          />
          <Route
            path="/properties/:id/images"
            element={
              <ProtectedRoute requiredPermission="property.image.manage">
                <AppShell>
                  <PropertyImagesPage />
                </AppShell>
              </ProtectedRoute>
            }
          />

          <Route
            path="/owners"
            element={
              <ProtectedRoute requiredPermission="owner.read">
                <AppShell>
                  <OwnerListPage />
                </AppShell>
              </ProtectedRoute>
            }
          />
          <Route
            path="/owners/new"
            element={
              <ProtectedRoute requiredPermission="owner.create">
                <AppShell>
                  <OwnerFormPage mode="create" />
                </AppShell>
              </ProtectedRoute>
            }
          />
          <Route
            path="/owners/:id"
            element={
              <ProtectedRoute requiredPermission="owner.read">
                <AppShell>
                  <OwnerDetailsPage />
                </AppShell>
              </ProtectedRoute>
            }
          />
          <Route
            path="/owners/:id/edit"
            element={
              <ProtectedRoute requiredPermission="owner.update">
                <AppShell>
                  <OwnerFormPage mode="edit" />
                </AppShell>
              </ProtectedRoute>
            }
          />

          {moduleRoutes.map((mod) => (
            <Route
              key={mod.id}
              path={mod.path}
              element={
                <ProtectedRoute requiredPermission={mod.requiredPermission}>
                  <AppShell>
                    <ModulePreviewPage moduleConfig={mod} />
                  </AppShell>
                </ProtectedRoute>
              }
            />
          ))}

          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
