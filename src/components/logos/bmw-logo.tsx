import { cn } from "@/lib/utils";

export function BmwLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 512 512"
      xmlns="http://www.w3.org/2000/svg"
      xmlSpace="preserve"
      fillRule="evenodd"
      clipRule="evenodd"
      strokeLinejoin="round"
      strokeMiterlimit="2"
      className={cn("text-black dark:text-white", className)}
    >
      <circle
        cx="256"
        cy="256"
        r="256"
        fill="currentColor"
      />
      <path
        d="M256 64c106.038 0 192 85.962 192 192s-85.962 192-192 192S64 362.038 64 256 149.962 64 256 64zm0 32c88.366 0 160 71.634 160 160s-71.634 160-160 160S96 344.366 96 256 167.634 96 256 96z"
        fill="#ccc"
        fillRule="nonzero"
      />
      <path
        d="M256 96v160h160c0-88.366-71.634-160-160-160z"
        fill="#fff"
      />
      <path
        d="M256 256V96C167.634 96 96 167.634 96 256h160z"
        fill="#29a3e1"
      />
      <path
        d="M256 416c-88.366 0-160-71.634-160-160h160v160z"
        fill="#fff"
      />
      <path
        d="M416 256c0 88.366-71.634 160-160 160V256h160z"
        fill="#29a3e1"
      />
      <path
        fill="#444"
        d="M232.832 153.6h46.336v204.8h-46.336z"
      />
      <path
        fill="#444"
        d="M209.792 153.6h23.04v204.8h-23.04zM279.168 153.6h23.04v204.8h-23.04z"
      />
    </svg>
  );
}
