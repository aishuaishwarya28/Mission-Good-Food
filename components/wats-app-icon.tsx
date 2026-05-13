
// import { PhoneIcon as WhatsappIcon } from 'lucide-react'
// import Link from "next/link"
// import Image from 'next/image'
// interface WhatsAppIconProps {
//   phoneNumber: string
//   message?: string
// }

// export function WhatsAppIcon({ phoneNumber, message = "Hello!" }: WhatsAppIconProps) {
//   const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`

//   return (
//     <Link
//       href={whatsappUrl}
//       target="_blank"
//       rel="noopener noreferrer"
//       className="fixed z-20 bottom-10 right-4 bg-green-500 text-white rounded-2xl shadow-lg hover:bg-green-600 transition-colors"
//       aria-label="Chat on WhatsApp"
//     >
//       <Image alt='whatsapp' width={65} height={65} src='/assets/img/whatsapp.png'/>
//     </Link>
//   )
// }


// components/wats-app-icon.tsx
import { PhoneIcon as WhatsappIcon } from 'lucide-react';
import Link from "next/link";
import Image from 'next/image';
import watsupicon from '../public/Whatsappcompressed.webp'

interface WhatsAppIconProps {
  phoneNumber: string;
  message?: string;
}

export function WhatsAppIcon({ phoneNumber, message = "Hello! I have a question about your products." }: WhatsAppIconProps) {
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <Link
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[9999] group" // High z-index + group for hover
      aria-label="Chat with us on WhatsApp"
    >
      <div className="relative">
        {/* Optional: Add pulse animation */}
        {/* <div className="absolute inset-0 bg-green-400 rounded-full animate-ping opacity-75 group-hover:opacity-100"></div> */}
        
        {/* Main Button */}
        <div className="relative bg-green-500 hover:bg-green-600 text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-110 p-3">
          <Image
            src={watsupicon}
            alt="WhatsApp"
            width={60}
            height={60}
            className="w-10 h-10 md:w-10 md:h-10 lg:w-11 lg:h-11" // Responsive size
            priority // Loads fast since it's always visible
          />
        </div>
      </div>
    </Link>
  );
}