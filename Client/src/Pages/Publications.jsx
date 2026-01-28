import { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import CreatePublication from './CreatePublication';

export default function Publications() {
  const { token,user,logout } = useContext(AuthContext);
  const [publications, setPublications] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3001/api/publications', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(res => res.json())
      .then(data => setPublications(data));
  }, [token]);

  const handleCreated = (newPub) => {
    setPublications(prev => [newPub, ...prev]);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
        <div className="bg-white shadow-sm mb-6">
        <div className="max-w-2xl mx-auto flex justify-between items-center p-4">
          <div className="text-sm text-gray-700">
            👋 Hola, <span className="font-semibold">{user?.name}</span>
          </div>

          <button
            onClick={logout}
            className="text-sm text-red-500 hover:text-red-600 font-medium"
          >
            Cerrar sesión
          </button>
        </div>
      </div>
      <div className="max-w-2xl mx-auto space-y-6">

        
        <CreatePublication onCreated={handleCreated} />

        <div className="space-y-4">
          {publications.map(pub => (
            <div
              key={pub.id}
              className="bg-white rounded-xl shadow-sm p-4"
            >
              <p className="text-gray-800 text-sm mb-3">
                {pub.message}
              </p>

              <div className="flex items-center justify-between text-xs text-gray-500">
                <span className="font-medium text-gray-700">
                  {pub.User?.name || 'Usuario'}
                </span>

                <span>
                  {new Date(pub.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
