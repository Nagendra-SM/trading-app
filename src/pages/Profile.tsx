import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const navigate = useNavigate();
  
  return (
    <div className="px-4 pt-16 pb-20 min-h-screen text-white bg-black">
      <h1 className="mb-6 text-2xl font-bold">Profile</h1>
      <div className="p-6 bg-gray-900 rounded-lg">
        <p className="text-gray-300">Your profile information will be displayed here</p>
      </div>
    </div>
  );
}
