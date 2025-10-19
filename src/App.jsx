import { useState, useEffect } from 'react';
import { useAuth } from './context/AuthContext';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import TaskItem from './components/TaskItem';
import AuthForm from './components/AuthForm';

function App() {
  const { user, loading, logout } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900">Todo Manager</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              {user ? (
                <>
                  <span className="text-gray-700">Hola, {user.name}</span>
                  <button
                    onClick={logout}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
                  >
                    Cerrar Sesión
                  </button>
                </>
              ) : (
                <span className="text-gray-500">Inicia sesión para gestionar tus tareas</span>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Contenido Principal */}
      <main className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {user ? (
          // Usuario autenticado - Mostrar tareas
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Tus Tareas
              </h2>
              <p className="text-gray-600">
                Gestiona tus tareas personales de forma segura
              </p>
            </div>
            <TaskList />
          </div>
        ) : (
          // Usuario no autenticado - Mostrar formulario de auth
          <div className="max-w-md mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Todo Manager
              </h2>
              <p className="text-gray-600">
                Gestiona tus tareas de forma segura y privada
              </p>
            </div>
            <AuthForm />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;