import { useState } from "react";
import { profile } from "../data/profile";
import { useText } from "../i18n/language";
import { ui } from "../i18n/ui";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mqpzbrvd";
const emptyForm = { name: "", email: "", message: "" };
const rowClass = "grid gap-1 py-5 sm:grid-cols-[8rem_1fr]";
const labelClass = "mb-2 block text-sm font-medium";

const Aboutme = () => {
  const t = useText(ui.contact);
  const [formData, setFormData] = useState(emptyForm);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleChange = ({ target: { name, value } }) => setFormData((prev) => ({ ...prev, [name]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setHasError(false);
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, _subject: "Nhận xét mới từ trang cá nhân" }),
      });
      if (!response.ok) throw new Error(`Formspree trả về mã ${response.status}`);
      setIsSubmitted(true);
      setFormData(emptyForm);
    } catch (err) {
      console.error(err);
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="shell grid gap-12 pb-20 pt-28 md:pb-28 md:pt-32 lg:grid-cols-2 lg:gap-20">
      <div>
        <h1 className="section-title">{t.title}</h1>
        <p className="section-lead">
          {t.lead}
        </p>

        <dl className="mt-10 divide-y divide-line border-y border-line">
          <div className={rowClass}>
            <dt className="text-muted">Email</dt>
            <dd className="flex flex-col items-start gap-2">
              {profile.emails.map((email) => (
                <a key={email} href={`mailto:${email}`} className="link">
                  {email}
                </a>
              ))}
            </dd>
          </div>
          <div className={rowClass}>
            <dt className="text-muted">{t.phone}</dt>
            <dd>
              <a href={`tel:${profile.phone}`} className="link tabular-nums">
                {profile.phone}
              </a>
            </dd>
          </div>
          <div className={rowClass}>
            <dt className="text-muted">{t.address}</dt>
            <dd className="leading-relaxed">
              {t.addressNow}
              <span className="block text-sm text-muted">{t.addressOld}</span>
            </dd>
          </div>
          <div className={rowClass}>
            <dt className="text-muted">{t.social}</dt>
            <dd className="flex flex-wrap gap-x-5 gap-y-2">
              {profile.socials.map(({ name, href }) => (
                <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="link">
                  {name}
                </a>
              ))}
            </dd>
          </div>
        </dl>
      </div>

      <div className="panel self-start p-6 sm:p-8">
        <h2 className="text-2xl">{t.formTitle}</h2>
        {isSubmitted ? (
          <div role="status" className="mt-6 space-y-5">
            <p className="leading-relaxed">{t.thanks}</p>
            <button type="button" className="btn btn-secondary" onClick={() => setIsSubmitted(false)}>
              {t.another}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label htmlFor="name" className={labelClass}>{t.name}</label>
              <input id="name" name="name" autoComplete="name" required value={formData.name} onChange={handleChange} className="field" />
            </div>
            <div>
              <label htmlFor="email" className={labelClass}>Email</label>
              <input id="email" name="email" type="email" autoComplete="email" required value={formData.email} onChange={handleChange} className="field" />
            </div>
            <div>
              <label htmlFor="message" className={labelClass}>{t.message}</label>
              <textarea id="message" name="message" rows="5" required value={formData.message} onChange={handleChange} className="field" />
            </div>
            {hasError && (
              <p role="alert" className="text-sm leading-relaxed text-red-700 dark:text-red-300">{t.error}</p>
            )}
            <button type="submit" disabled={isLoading} className="btn btn-primary w-full">
              {isLoading ? t.sending : t.send}
            </button>
          </form>
        )}
      </div>
    </main>
  );
};

export default Aboutme;
