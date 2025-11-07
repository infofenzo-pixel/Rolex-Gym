import WhatsAppIcon from "@/assets/whatsapp-icon.png";

const WhatsAppWidget = () => {
  const whatsappUrl = "https://wa.me/6383213966";

  return (
    <div className="fixed bottom-8 left-8 z-50">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-[48px] h-[48px] flex items-center justify-center"
      >
        <img src={WhatsAppIcon} alt="WhatsApp" className="w-full h-full" />
      </a>
    </div>
  );
};

export default WhatsAppWidget;
