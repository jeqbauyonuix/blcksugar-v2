import { MapPin, UsersRound, Utensils } from "lucide-react";

function CoffeeBean() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <ellipse
        cx="12"
        cy="12"
        rx="8.3"
        ry="10.2"
        transform="rotate(32 12 12)"
      />
      <path d="M17.5 3.3C11 6 13 18 6.5 20.6" />
    </svg>
  );
}

const benefits = [
  { icon: CoffeeBean, label: "Quality Coffee" },
  { icon: Utensils, label: "Delicious Food" },
  { icon: UsersRound, label: "Cozy Ambience" },
  { icon: MapPin, label: "In Cabuyao" },
];

export default function CafeBenefits() {
  return (
    <ul
      aria-label="Café highlights"
      className="benefits strip relative grid grid-cols-2 min-[701px]:grid-cols-4"
    >
      {benefits.map(({ icon: Icon, label }) => (
        <li key={label} className="flex flex-col items-center">
          <span aria-hidden="true">
            <Icon />
          </span>
          {label}
        </li>
      ))}
    </ul>
  );
}
