import {
  createIcons, Menu, X, Moon, Sun, Star, ArrowRight, ArrowUpRight, Mail, Phone, Check, CircleAlert,
  Users, ChartColumn, Rocket, Wallet, Briefcase, Timer, HeartPulse, MessagesSquare,
  ListChecks, FileText, Scissors, Bookmark,
} from "lucide";
import { siGithub, siGoogleplay, siAppstore } from "simple-icons";

const icons = {
  Menu, X, Moon, Sun, Star, ArrowRight, ArrowUpRight, Mail, Phone, Check, CircleAlert,
  Users, ChartColumn, Rocket, Wallet, Briefcase, Timer, HeartPulse, MessagesSquare,
  ListChecks, FileText, Scissors, Bookmark,
};

/** Replaces every <i data-lucide="..."> under `root` with an inline SVG. */
export function renderIcons(root = document) {
  createIcons({ icons, root, attrs: { "aria-hidden": "true", "stroke-width": 1.75 } });
}

const brands = { github: siGithub, googleplay: siGoogleplay, appstore: siAppstore };

/** Inline brand mark from simple-icons, filled with the current text colour. */
export function brandIcon(name, className = "size-5") {
  const icon = brands[name];
  return `<svg class="${className}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${icon.path}"/></svg>`;
}
