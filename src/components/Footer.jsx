import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-8">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* 🔶 Brand Info */}
          <div>
            <a href="#" className="text-3xl font-extrabold text-white flex items-center gap-1 mb-6">
              <span className="text-orange-500">Thari</span>malar
            </a>

            <p className="text-gray-400 mb-6 leading-relaxed">
              Your ultimate destination for premium, trendy, and elegant fashion for every occasion.
            </p>

            {/* Social Icons */}
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-orange-500 hover:text-white transition">
                <FaFacebook size={18} />
              </a>

              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-orange-500 hover:text-white transition">
                <FaTwitter size={18} />
              </a>

              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-orange-500 hover:text-white transition">
                <FaInstagram size={18} />
              </a>
            </div>
          </div>

          {/* 🔶 Quick Links */}
          <div>
            <h4 className="text-white text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About Us', 'Shop Collection', 'Offers', 'Contact'].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-orange-500 transition flex items-center group">
                    <span className="w-2 h-2 rounded-full bg-orange-500 mr-3 opacity-0 group-hover:opacity-100"></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 🔶 Customer Service */}
          <div>
            <h4 className="text-white text-lg font-bold mb-6">Customer Service</h4>
            <ul className="space-y-4">
              {['FAQ', 'Shipping', 'Returns', 'Track Order', 'Size Guide'].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-purple-400 transition flex items-center group">
                    <span className="w-2 h-2 rounded-full bg-purple-400 mr-3 opacity-0 group-hover:opacity-100"></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 🔶 Contact Info */}
          <div>
            <h4 className="text-white text-lg font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <MapPin className="text-orange-500 mt-1" size={20} />
                <span>Arupukottai, Tamil Nadu, India</span>
              </li>

              <li className="flex items-center gap-4">
                <Phone className="text-orange-500" size={20} />
                <span>+91 88381 85633</span>
              </li>

              <li className="flex items-center gap-4">
                <Mail className="text-orange-500" size={20} />
                <span>support@tharimalar.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* 🔻 Bottom */}
        <div className="pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Tharimalar. All rights reserved.</p>
          <p className="mt-2">Designed with ❤️ for fashion lovers</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;