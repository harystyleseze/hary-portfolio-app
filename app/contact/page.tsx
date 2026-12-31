import { SectionTitle } from "@/components/ui";

export default function Contact() {
  return (
    <div>
      <section className="section">
        <div className="container">
          <SectionTitle title="Get in touch" description="I'm open to engineering roles, open-source collaboration, and contract work — especially in Web3 infrastructure, AI agents, and developer experience." />
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            <div className="space-y-6">
              <div className="card p-6">
                <h3 className="heading-md mb-3">Email</h3>
                <p className="text-brand-600 leading-relaxed mb-3">ceze5265@gmail.com</p>
              </div>
              <div className="card p-6">
                <h3 className="heading-md mb-3">Location</h3>
                <p className="text-brand-600 leading-relaxed mb-3">Lagos, Nigeria</p>
              </div>
              <div className="card p-6">
                <h3 className="heading-md mb-3">Available for</h3>
                <ul className="space-y-2 text-brand-600 text-sm leading-relaxed">
                  <li>Full-time & contract engineering roles</li>
                  <li>Open-source collaboration</li>
                  <li>Web3 infrastructure & AI agent projects</li>
                  <li>Developer relations & community workshops</li>
                  <li>Technical writing & research</li>
                </ul>
              </div>
            </div>
            <div className="card p-8 lg:p-12">
              <form action="#" className="space-y-5" method="POST">
                <div>
                  <label className="label" htmlFor="name">Name</label>
                  <input id="name" className="input" type="text" required />
                </div>
                <div>
                  <label className="label" htmlFor="email">Email</label>
                  <input id="email" className="input" type="email" required />
                </div>
                <div>
                  <label className="label" htmlFor="subject">Subject</label>
                  <input id="subject" className="input" type="text" />
                </div>
                <div>
                  <label className="label" htmlFor="message">Message</label>
                  <textarea id="message" className="input" rows={5} required></textarea>
                </div>
                <button className="btn-primary w-full">Send message</button>
              </form>
            </div>
          </div>
          <div className="mt-16 flex gap-6 justify-center flex-wrap">
            <a href="https://x.com/harystyleshq" className="text-brand-600 hover:text-accent transition-colors">X / Twitter</a>
            <a href="https://www.linkedin.com/in/harrison-eze-dev/" className="text-brand-600 hover:text-accent transition-colors">LinkedIn</a>
            <a href="https://github.com/harystyleseze" className="text-brand-600 hover:text-accent transition-colors">GitHub</a>
            <a href="https://t.me/DevHarystyles" className="text-brand-600 hover:text-accent transition-colors">Telegram</a>
            <a href="https://instagram.com/harystyleshq" className="text-brand-600 hover:text-accent transition-colors">Instagram</a>
          </div>
        </div>
      </section>
    </div>
  );
}
