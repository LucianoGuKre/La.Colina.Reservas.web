import ContactSection from "../ContactSection";

export default function ContactSectionExample() {
  return (
    <div className="p-8">
      <ContactSection 
        whatsapp="5491112345678"
        instagram="@lacolina_potrero"
        onWhatsAppClick={() => {
          console.log("WhatsApp clicked");
        }}
      />
    </div>
  );
}
