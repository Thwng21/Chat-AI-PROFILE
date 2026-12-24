import SmartChatbot from "../components/SmartChatbot";
import { useText } from "../i18n/language";
import { ui } from "../i18n/ui";

const Chat = () => {
  const t = useText(ui.chat);
  return (
  <main className="shell pb-20 pt-28 md:pb-28 md:pt-32">
    <h1 className="section-title">{t.title}</h1>
    <p className="section-lead">
      {t.lead}
    </p>
    <SmartChatbot />
  </main>
  );
};

export default Chat;
