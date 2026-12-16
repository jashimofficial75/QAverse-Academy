"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = { links: { href: string; label: string }[]; label: string; activePath?: string };

/** Reads the current path to highlight the active link; `activePath` renders a static version for the prerendered shell. */
export function NavLinks(props: Props) {
  return props.activePath !== undefined ? <NavList {...props} pathname={props.activePath} /> : <LiveNavLinks {...props} />;
}

function LiveNavLinks(props: Props) {
  const pathname = usePathname();
  return <NavList {...props} pathname={pathname} />;
}

function NavList({ links, label, pathname }: Props & { pathname: string }) {
  return (
    <nav aria-label={label} className="order-3 w-full sm:order-none sm:w-auto">
      <ul className="flex gap-1 overflow-x-auto">
        {links.map((l) => {
          const active = pathname === l.href || pathname.startsWith(`${l.href}/`);
          return (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`block whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium ${
                  active ? "bg-brand text-white" : "text-ink hover:bg-line/50"
                }`}
              >
                {l.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
