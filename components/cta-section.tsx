import { Button } from 'shadcn/ui';

const CTASection = () => {
  return (
    <div className="bg-gray-100 p-6 rounded-lg shadow-md text-center">
      <h2 className="text-2xl font-bold mb-4">Ready to shorten your links?</h2>
      <p className="mb-6 text-gray-700">Join us and start managing your links effectively. It’s quick, easy, and free!</p>
      <div className="flex justify-center gap-4">
        <Button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Start Now</Button>
        <Button className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400">View Documentation</Button>
      </div>
    </div>
  );
};

export default CTASection;