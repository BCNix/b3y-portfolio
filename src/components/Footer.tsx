import { profile } from "@/data/site";

export default function Footer() {
  return (
    <footer>
      <ul>
        {profile.links.map((link) => (
          <li key={link.href}>
            <a href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <p>
        &copy; {new Date().getFullYear()} {profile.name}
      </p>
    </footer>
  );
}
