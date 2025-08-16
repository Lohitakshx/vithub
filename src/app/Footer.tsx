export default function Footer() {
  return (
    <footer className="w-full py-4 border-t bg-white/80 backdrop-blur text-center text-gray-500 text-sm mt-auto">
      © {new Date().getFullYear()} Vithub. All rights reserved.
    </footer>
  );
}
