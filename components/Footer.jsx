export default function Footer() {
  return (
    <footer className="border-t border-gray-200/70 dark:border-white/10">
      <div className="container py-6 flex flex-col sm:flex-row items-center justify-between gap-3 footer">
        <div>© {new Date().getFullYear()} Whatbytes. All rights reserved.</div>
        <div className="flex items-center gap-3 opacity-80">
          <span>🐦</span>
          <span>📸</span>
          <span>💼</span>
        </div>
      </div>
    </footer>
  );
}
