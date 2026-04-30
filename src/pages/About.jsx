function About() {
  return (
    <div className="p-6 max-w-2xl">
      <div className="bg-white rounded-xl shadow p-8 flex flex-col gap-6">
        <h1 className="text-3xl font-semibold">About PawFinder</h1>
        <p className="text-gray-600 leading-relaxed">
          PawFinder is a pet adoption platform that connects animals in need with loving homes.
          Our mission is to make the adoption process simple, transparent, and accessible for everyone.
        </p>
        <div className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold">What we do</h2>
          <ul className="text-gray-600 flex flex-col gap-2">
            <li>Browse dogs and cats available for adoption</li>
            <li>Submit adoption requests online</li>
            <li>Match pets with the right families</li>
            <li>Ensure animal welfare through our blacklist system</li>
          </ul>
        </div>
        <div className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold">How it works</h2>
          <ol className="text-gray-600 flex flex-col gap-2 list-decimal list-inside">
            <li>Create an account or browse as a visitor</li>
            <li>Find a pet you love in our All Pets section</li>
            <li>Submit an adoption request with your details</li>
            <li>Our team reviews your request and contacts you</li>
          </ol>
        </div>
        <div className="flex flex-col gap-3 border-t border-gray-100 pt-4">
          <h2 className="text-xl font-semibold">Try it out</h2>
          <div className="text-gray-600 flex flex-col gap-2 text-sm">
            <p>Register with <span className="font-medium text-[#9B89C4]">admin@pawfinder.com</span> to get admin access — you can manage pets, view adoption history, and handle the blacklist.</p>
            <p>Any other email gives you a subscriber account — browse pets and submit adoption requests.</p>
          </div>
        </div>
        <p className="text-gray-400 text-sm">
          Built with React — PawFinder 2026
        </p>
      </div>
    </div>
  )
}

export default About
