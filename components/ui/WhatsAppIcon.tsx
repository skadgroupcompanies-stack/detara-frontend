export default function WhatsAppIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={`shrink-0 ${className}`} aria-hidden>
      <path
        fillRule="evenodd"
        d="M12 2.500a9.500 9.500 0 0 0-8.100 14.400L2.500 21.500l4.700-1.300A9.500 9.500 0 1 0 12 2.500ZM8.700 7.300c-.5 0-1 .3-1.200.9-.4 1.200 0 2.700 1.200 4.200 1.300 1.800 3 3 4.800 3.500.9.200 1.700-.2 2-.9l.2-.6c.1-.3 0-.6-.3-.7l-1.500-.7c-.3-.1-.5 0-.7.2l-.6.7c-1.100-.4-2.100-1.300-2.600-2.400l.7-.6c.2-.2.3-.5.2-.8l-.7-1.600c-.1-.3-.3-.4-.6-.4h-.2Z"
      />
    </svg>
  );
}