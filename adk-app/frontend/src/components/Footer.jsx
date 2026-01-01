import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-white border-t mt-auto">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} ADK Presenter. Tous droits réservés.
          </div>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/legal" className="text-gray-500 hover:text-gray-900 text-sm">
              Mentions Légales
            </Link>
            <Link to="/contact" className="text-gray-500 hover:text-gray-900 text-sm">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
