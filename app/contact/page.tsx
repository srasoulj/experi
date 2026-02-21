export default function Contact() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="text-3xl mb-8">Contact</h1>

      <div className="space-y-8">
        <div className="space-y-6 text-gray-800 leading-relaxed">
          <p>
            I&apos;m always interested in hearing from thoughtful people working
            on meaningful projects.
          </p>

          <p>
            Whether you have a question, an idea to discuss, or a potential
            collaboration in mind, feel free to reach out.
          </p>
        </div>

        <div className="space-y-4 pt-8">
          <div className="flex items-baseline gap-4">
            <span className="text-sm text-gray-500 w-20">Email</span>
            <a
              href="mailto:hello@example.com"
              className="text-black hover:opacity-60 transition-opacity"
            >
              hello@example.com
            </a>
          </div>

          <div className="flex items-baseline gap-4">
            <span className="text-sm text-gray-500 w-20">Twitter</span>
            <a
              href="https://twitter.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black hover:opacity-60 transition-opacity"
            >
              @yourusername
            </a>
          </div>

          <div className="flex items-baseline gap-4">
            <span className="text-sm text-gray-500 w-20">LinkedIn</span>
            <a
              href="https://linkedin.com/in/yourprofile"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black hover:opacity-60 transition-opacity"
            >
              linkedin.com/in/yourprofile
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-600">
            I typically respond within a few days. Please be patient—good
            conversations take time.
          </p>
        </div>
      </div>
    </div>
  );
}
