import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function ContactDetails() {
  return (
    <div className="space-y-6 bg-slate-900 text-white p-8 rounded-xl">
      <h2 className="text-xl font-bold">Wholesale HQ Office</h2>
      <p className="text-slate-400 text-sm">
        Our team is here to help with product information, orders, deliveries,
        and bulk purchases across villages, towns, and nearby cities.
      </p>

      <div className="space-y-4 pt-4 text-sm">
        <div className="flex items-start gap-3">
          <MapPin className="w-5 h-5 text-indigo-400 shrink-0 mt-1" />
          <div>
            <strong className="block text-white">Sales & Support</strong>
            <span className="text-slate-300">
              Harchanda Moarh, Jarwal, Uttar Pradesh 271904
            </span>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Phone className="w-5 h-5 text-indigo-400 shrink-0 mt-1" />
          <div>
            <strong className="block text-white">Direct Line</strong>
            <span className="text-slate-300">+91 8299765282</span>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Mail className="w-5 h-5 text-indigo-400 shrink-0 mt-1" />
          <div>
            <strong className="block text-white">Corporate Inquiry</strong>
            <span className="text-slate-300">sales@Hind Footwear.com</span>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Clock className="w-5 h-5 text-indigo-400 shrink-0 mt-1" />
          <div>
            <strong className="block text-white">Operations Hours</strong>
            <span className="text-slate-300">All Days: 8:00 AM – 7:30 PM</span>
          </div>
        </div>
      </div>
    </div>
  );
}
