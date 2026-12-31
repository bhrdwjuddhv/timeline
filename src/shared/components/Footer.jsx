import { Link } from "react-router-dom";

const socialLinks = [
    { name: "GitHub", icon: "bi-github", url: "https://github.com/bhrdwjuddhv" },
    { name: "LinkedIn", icon: "bi-linkedin", url: "https://www.linkedin.com/in/bhrdwjuddhv/" },
    { name: "X / Twitter", icon: "bi-twitter-x", url: "https://x.com/uddhavbhard" },
];

export default function Footer() {
    return (
        <footer className="relative bg-field text-white">
            <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 py-12 md:flex-row md:items-end md:justify-between md:px-8">
                <div>
                    <div className="flex items-center gap-3 text-lg font-medium tracking-tight">
                        <img src="/logo.webp" alt="" className="h-8 w-8 rounded-lg object-cover" />
                        Timeline
                    </div>
                    <p className="mt-4 max-w-sm leading-7 text-white/80">
                        A visual calendar for planning social content, one brand or campaign at a time.
                    </p>
                </div>

                <div className="flex flex-col gap-5 md:items-end">
                    <div className="flex items-center gap-2">
                        {socialLinks.map((social) => (
                            <a
                                key={social.name}
                                href={social.url}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={social.name}
                                className="grid h-11 w-11 place-items-center rounded-lg text-lg transition-colors hover:bg-white/10"
                            >
                                <i className={`bi ${social.icon}`} />
                            </a>
                        ))}
                    </div>
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/80">
                        <a
                            href="https://www.candiq.app/feedback/e3mpAgO7"
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-white"
                        >
                            Leave feedback
                        </a>
                        <Link to="/terms" className="hover:text-white">Terms of Use</Link>
                        <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
                        <span>© 2026 Timeline</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
