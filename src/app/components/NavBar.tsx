import Link from "next/link";
import React from "react";

interface NavProps {
  items: NavItem[];
}

type NavItem = {
  title: string;
  href: string;
  icon?: React.ReactNode;
};

export default function NavBar({ items }: NavProps) {
  return (
    <div className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      
      <nav className="pointer-events-auto flex items-center gap-30 rounded-full border border-gray-200/50 bg-white/70 px-6 py-2.5 shadow-lg shadow-black/[0.03] backdrop-blur-xl transition-all dark:border-white/10 dark:bg-black/70">
        
        <Link href="/" className="font-bold text-sm tracking-tight text-gray-900 dark:text-white mr-2">
          LOGO
        </Link>

        
        <div className="flex items-center gap-1">
          {items.map((item) => (
            <a 
              key={item.title} 
              href={item.href} 
              className="rounded-full px-3 py-1.5 text-sm font-medium text-gray-600 transition-all hover:bg-gray-950/5 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-white/10 dark:hover:text-white"
            >
              <span className="capitalize">{item.title}</span>
            </a>
          ))}
        </div>

      </nav>
    </div>
  );
}
