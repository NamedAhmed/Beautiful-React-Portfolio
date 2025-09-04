
export const ContactSection = () => {
  return (
    <section id="contact" className="py-24 px-4 relative">
      <div className="container max-w-xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
          <span className="text-primary">Contact</span> Me
        </h2>
        <p className="text-center text-muted-foreground mb-8">
          Interested in working together or have a question? Fill out the form below and I'll get back to you!
        </p>
        <form
          className="space-y-6"
          action="mailto:Ahmed_Z101@hotmail.com"
          method="POST"
        >
          <div>
            <label className="block mb-2 font-medium" htmlFor="name">
              Name
            </label>
            <input
              className="w-full px-4 py-2 rounded-lg border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              type="text"
              id="name"
              name="name"
              required
            />
          </div>
          <div>
            <label className="block mb-2 font-medium" htmlFor="email">
              Email
            </label>
            <input
              className="w-full px-4 py-2 rounded-lg border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              type="email"
              id="email"
              name="email"
              required
            />
          </div>
          <div>
            <label className="block mb-2 font-medium" htmlFor="message">
              Message
            </label>
            <textarea
              className="w-full px-4 py-2 rounded-lg border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              id="message"
              name="message"
              rows={5}
              required
            />
          </div>
          <button
            type="submit"
            className="cosmic-button w-full"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};