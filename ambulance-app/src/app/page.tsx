import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            Emergency Ambulance Booking
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Connect patients with the right ambulance and hospital during medical emergencies.
            Smart recommendations powered by AI and real-time data.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-3xl mb-4">🚑</div>
            <h3 className="text-xl font-semibold mb-2">For Patients</h3>
            <p className="text-gray-600 mb-4">
              Describe your symptoms and get instant hospital recommendations with Google ratings.
            </p>
            <Link
              href="/auth/signin?role=patient"
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Patient Login
            </Link>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-3xl mb-4">👨‍⚕️</div>
            <h3 className="text-xl font-semibold mb-2">For Drivers</h3>
            <p className="text-gray-600 mb-4">
              Receive emergency requests and provide life-saving transportation.
            </p>
            <Link
              href="/auth/signin?role=driver"
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Driver Login
            </Link>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-3xl mb-4">🏥</div>
            <h3 className="text-xl font-semibold mb-2">For Hospitals</h3>
            <p className="text-gray-600 mb-4">
              Manage patient referrals and bed availability in real-time.
            </p>
            <Link
              href="/auth/signin?role=hospital"
              className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
            >
              Hospital Login
            </Link>
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-4">Why Choose Our Platform?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded shadow">
              <div className="text-2xl mb-2">🤖</div>
              <h4 className="font-semibold">AI Assessment</h4>
              <p className="text-sm text-gray-600">Smart symptom analysis</p>
            </div>
            <div className="bg-white p-4 rounded shadow">
              <div className="text-2xl mb-2">⭐</div>
              <h4 className="font-semibold">Google Ratings</h4>
              <p className="text-sm text-gray-600">Best hospital recommendations</p>
            </div>
            <div className="bg-white p-4 rounded shadow">
              <div className="text-2xl mb-2">⚡</div>
              <h4 className="font-semibold">Real-time</h4>
              <p className="text-sm text-gray-600">Instant notifications</p>
            </div>
            <div className="bg-white p-4 rounded shadow">
              <div className="text-2xl mb-2">🛏️</div>
              <h4 className="font-semibold">Bed Tracking</h4>
              <p className="text-sm text-gray-600">Live hospital capacity</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
