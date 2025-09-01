import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-200 py-10 mt-12">
      <div className="w-full mx-auto px-4 overflow-hidden">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* Column 1 - Main Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-orange-400">Home</Link></li>
              <li><Link to="/outlets" className="hover:text-orange-400">Outlets</Link></li>
              <li><Link to="/about" className="hover:text-orange-400">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-orange-400">Contact Us</Link></li>
              <li><Link to="/menu" className="hover:text-orange-400">Menu</Link></li>
            </ul>
          </div>

          {/* Column 2 - Customer Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Customer Service</h3>
            <ul className="space-y-2">
              <li><Link to="/reservation" className="hover:text-orange-400">Reserve Table</Link></li>
              <li><Link to="/order" className="hover:text-orange-400">Order Online</Link></li>
              <li><Link to="/faq" className="hover:text-orange-400">FAQs</Link></li>
              <li><Link to="/gallery" className="hover:text-orange-400">Gallery</Link></li>
              <li><Link to="/careers" className="hover:text-orange-400">Careers</Link></li>
            </ul>
          </div>

          {/* Column 3 - Restaurant Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Information</h3>
            <ul className="space-y-2">
              <li><Link to="/privacy-policy" className="hover:text-orange-400">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-orange-400">Terms of Service</Link></li>
              <li><Link to="/events" className="hover:text-orange-400">Events</Link></li>
              <li><Link to="/gift-cards" className="hover:text-orange-400">Gift Cards</Link></li>
              <li><Link to="/feedback" className="hover:text-orange-400">Feedback</Link></li>
            </ul>
          </div>

          {/* Column 4 - Contact & Social */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-2">
              <li>Email: <a href="mailto:info@restaurant.com" className="hover:text-orange-400">info@restaurant.com</a></li>
              <li>Phone: <a href="tel:+1234567890" className="hover:text-orange-400">+1 234 567 890</a></li>
              <li>123 Food Street, Food City</li>
              <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-orange-400">Instagram</a></li>
              <li><a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-orange-400">Facebook</a></li>
            </ul>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm text-gray-400">
          &copy; {new Date().getFullYear()} Foodie's Paradise. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;