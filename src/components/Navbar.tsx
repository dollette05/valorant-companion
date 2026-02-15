import Link from 'next/link';

export default function Navbar() {
  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Agents', href: '/agents' },
    { name: 'Weapons', href: '/weapons' },
    { name: 'Maps', href: '/maps' },
  ];

  return (
    <nav className="bg-gray-900 text-white p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-red-500 hover:text-red-400 transition-colors duration-200">
          VALORANT Companion
        </Link>
        <div className="flex space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-lg font-medium hover:text-red-400 transition-colors duration-200"
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
