export default function GoogleMapEmbed() {
  return (
    <div className="w-full h-[500px] rounded-xl overflow-hidden border border-slate-200">
      <iframe
        title="Hind Footwear Location"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d679.3671028034493!2d81.54287546138447!3d27.16706645639198!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39999dc5ffaba321%3A0xffa2993ceb8144f7!2sHindFootwaer!5e0!3m2!1sen!2sin!4v1785667733611!5m2!1sen!2sin"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
