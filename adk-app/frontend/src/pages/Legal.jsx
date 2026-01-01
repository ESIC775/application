import { Link } from "react-router-dom";
import SEO from "../components/SEO";

const Legal = () => {
  return (
    <div className="bg-white py-16 px-4 overflow-hidden sm:px-6 lg:px-8 lg:py-24">
      <SEO 
          title="Legal & Privacy Policy" 
          description="Read ADK Presenter's Terms of Service and Privacy Policy."
      />
      <div className="relative max-w-xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-blue">
        <h1>Legal Notice & Privacy Policy</h1>
        
        <section className="mb-8">
          <h2>1. Mentions Légales</h2>
          <p>
            <strong>ADK Presenter</strong><br />
            Represented by: Mohamed Daoud<br />
            Address: [Your Address Here], Paris, France<br />
            Email: contact@adk-presenter.com<br />
            Phone: +33 1 23 45 67 89
          </p>
          <p>
            Hosted by: [Provider Name]<br />
            [Provider Address]
          </p>
        </section>

        <section className="mb-8">
          <h2>2. Privacy Policy (GDPR)</h2>
          <p>
            We value your privacy. This policy outlines how we collect, use, and protect your personal information.
          </p>
          <h3>Data Collection</h3>
          <p>
            We collect personal data (name, email) only when you voluntarily submit it via our contact or registration forms.
            This data is used solely for communication and project management purposes.
          </p>
          <h3>Data Protection</h3>
          <p>
            We implement security measures to maintain the safety of your personal information. We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties.
          </p>
          <h3>Your Rights</h3>
          <p>
            In accordance with the GDPR, you have the right to access, rectify, or delete your personal data. To exercise these rights, please contact us at the email provided above.
          </p>
        </section>

        <section>
          <h2>3. Cookies</h2>
          <p>
            This site uses local storage for authentication purposes. We do not use third-party tracking cookies.
          </p>
        </section>
      </div>
    </div>
  );
};

export default Legal;
