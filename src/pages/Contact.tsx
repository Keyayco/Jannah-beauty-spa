import BookingForm from "@/components/BookingForm";
import ContactInfoCards from "@/components/ContactInfoCards";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";

export default function Contact() {
  return (
    <div>
      <Section
        eyebrow="Contact & Book"
        title="Reserve your calm."
        description="Call to book instantly, or send a booking request message you can copy and share."
      >
        <div className="grid gap-6 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <ContactInfoCards />
          </Reveal>

          <Reveal delayMs={140} className="md:col-span-7">
            <BookingForm />
          </Reveal>
        </div>
      </Section>
    </div>
  );
}
