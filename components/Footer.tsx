import SocialLinks from './SocialLinks';

export default function Footer() {
  return (
    <footer className="py-8 border-t border-gray-800">
      <div className="flex flex-col items-center gap-4">
        <SocialLinks />
        <p className="text-gray-400 text-sm">Designed & Built by Dalton Freeman</p>
      </div>
    </footer>
  );
}
