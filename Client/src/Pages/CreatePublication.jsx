import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export default function CreatePublication({ onCreated }) {
  const { user, token } = useContext(AuthContext);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  if (!user) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await fetch('http://localhost:3001/api/publication', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          message,
          userId: user.id
        })
      });

      if (!res.ok) throw new Error('Error al crear publicación');

      const data = await res.json();
      setMessage('');
      onCreated?.(data);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-4">
      <form onSubmit={handleSubmit} className="space-y-3">

        <textarea
          className="w-full resize-none border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows={3}
          placeholder="¿Qué estás pensando?"
          value={message}
          onChange={e => setMessage(e.target.value)}
          required
        />

        {error && (
          <p className="text-sm text-red-500">{error}</p>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Publicar
          </button>
        </div>

      </form>
    </div>
  );
}
