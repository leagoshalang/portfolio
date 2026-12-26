import { FaArrowUp } from 'react-icons/fa';

export default function ArrowUpRight({ size = 14, className = '' }) {
  return <FaArrowUp size={size} className={`-rotate-45 ${className}`.trim()} aria-hidden="true" />;
}
