export default function Newsletter() {
  return (
    <section className="py-24 bg-[#EBE9E4]">
      <div className="container mx-auto px-4 max-w-2xl text-center">
        <h2 className="text-2xl md:text-3xl font-serif text-stone-900 mb-4">
          Join The Club
        </h2>
        <p className="text-sm text-stone-600 mb-8 leading-relaxed">
          Sign up to get 10% off your first order, exclusive access to new
          drops, and styling tips straight to your inbox.
        </p>
        <form className="flex flex-col md:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-grow bg-white border border-stone-300 px-4 py-3 text-sm focus:outline-none focus:border-stone-900 transition-colors rounded-none"
            required
          />
          <button
            type="submit"
            className="bg-stone-900 text-white px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-stone-800 transition-colors"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
