interface HeaderProps {
  name: string;
  onEditClick: () => void;
}

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Profile', href: '#profile' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' }
];

export function Header({ name, onEditClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E4E6EB] bg-[#FAFAFA]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
        <a
          href="#top"
          className="font-display text-lg font-semibold tracking-tight text-[#111318] whitespace-nowrap shrink-0 truncate max-w-[200px] sm:max-w-none"
        >
          {name}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#4E5462] transition-colors duration-150 hover:text-[#111318] underline-offset-4 hover:underline whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={onEditClick}
          className="rounded-lg bg-[#111318] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer"
        >
          Edit Profile
        </button>
      </div>
    </header>
  );
}
