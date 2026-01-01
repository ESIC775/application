import { useState, useEffect } from "react";

const CookieBanner = () => {
    const [accepted, setAccepted] = useState(true);

    useEffect(() => {
        const consent = localStorage.getItem("adk_cookie_consent");
        if (!consent) {
            setAccepted(false);
        }
    }, []);

    const acceptCookies = () => {
        localStorage.setItem("adk_cookie_consent", "true");
        setAccepted(true);
    };

    if (accepted) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-gray-900 text-white p-4 flex justify-between items-center z-50">
            <div className="text-sm">
                <p>We use cookies to improve your experience. By continuing to visit this site you agree to our use of cookies.</p>
            </div>
            <button 
                onClick={acceptCookies}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-bold ml-4"
            >
                Accept
            </button>
        </div>
    );
};

export default CookieBanner;
