import ContactForm from "@/components/contact/ContactForm";
import ContactDetails from "@/components/contact/ContactDetails";
import GoogleMapEmbed from "@/components/contact/GoogleMapEmbed";

export const metadata = {
  title: "Contact Wholesale Sales",
  description:
    "Reach out to Hind Footwear for bulk inventory inquiries, dynamic quotes, or sample requests.",
};

export default function ContactPage() {
  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">
            Get in Touch with Sales
          </h1>
          <p className="text-slate-500 mt-2">
            Submit your business inquiry below or visit our distribution hub.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <ContactForm />
          <ContactDetails />
        </div>
      </div>
      <GoogleMapEmbed />
    </>
  );
}
