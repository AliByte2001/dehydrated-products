import whatsappIcon from '../assets/whatsapp-icon.gif';

export default function WhatsAppButton() {
  const phoneNumber = "+919370110092"; // Your WhatsApp number
  const message = encodeURIComponent(
    "Hello, I contacted you through your website and would like to know more about your products."
  );

  return (
    <div
      className="fixed bottom-6 right-6 z-50 cursor-pointer"
      style={{ width: '60px', height: '60px' }}
    >
      <a
        href={`https://api.whatsapp.com/send?phone=${phoneNumber}&text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <img
          src={whatsappIcon}
          alt="WhatsApp"
          className="w-full h-full"
        />
      </a>
    </div>
  );
}