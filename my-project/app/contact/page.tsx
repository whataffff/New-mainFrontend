import { Contact } from "@/components/contactPage/Contact";
import { getSeoMetadata } from "@/lib/roboto";

export const metadata = getSeoMetadata({
  title: "Контакты",
  description:
    "Свяжитесь с Лестницы 48: телефон 8 (920) 553-01-01, почта lest48@mail.ru. Липецк, ул. Петровско-разумовская, 145. Замер и расчёт бесплатно.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main>
      <Contact />
    </main>
  );
}