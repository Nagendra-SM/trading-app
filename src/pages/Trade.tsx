import { useNavigate } from 'react-router-dom';

export default function Trade() {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen bg-black text-white pt-16 pb-20 px-4">
      <h1 className="text-2xl font-bold mb-6">Trade</h1>
      <div className="bg-gray-900 rounded-lg p-6">
        <p className="text-gray-300">Trade interface will be implemented here</p>
      </div>
    </div>
  );
}
