import { Heart, Mail, Map, Phone } from "lucide-react";

const services = [
           "Personal Care",
"Home Care",
"Medical Care",
"24/7 Support",
"Companionship"
]

const links = [
    "About Us",
"Our Team",
"Insurance",
"Careers",
"Privacy Policy"
]

const contacts = [
    

    {
        icon: Mail,
        detail: "hummblecare8@gmail.com"
    },

]

function Footer() {
    return <div className="py-10 sm:py-16 bg-gray-800">
        <div className="px-5 sm:px-8">
            <div className="sm:flex sm:justify-between">
                <div className="w-full flex-1">
                <div className="flex items-center">
                    <div className="w-6 h-6 sm:w-10 sm:h-10 bg-green-500 rounded-sm sm:rounded-xl">
                        <Heart className="text-white w-full h-full p-1 sm:p-2" />
                    </div>
                    <p className="ml-2 text-lg sm:text-2xl font-semibold text-green-500">Hummble Care</p>
                </div>
                <p className="mt-4 text-sm sm:text-base text-gray-400">Providing compassionate, professional disability support services to empower individuals of all ages, promoting dignity, independence, and peace of mind for families.</p>
                </div>
                <div className="mt-10 sm:mt-0 flex-2 w-full flex">
                <div className="w-full sm:pl-20">
                    <p className="text-base sm:text-lg text-white font-semibold mb-4 sm:mb-6">Our Services</p>
                    {services.map((service,i)=>(
                        <p key={i} className="text-sm sm:text-base text-gray-400 mb-2 sm:mb-3">{service}</p>
                    ))}
                </div>
                <div className="w-full pl-10 sm:pl-20">
                    <p className="text-base sm:text-lg text-white font-semibold mb-4 sm:mb-6">Quick Links</p>
                    {links.map((link,i)=>(
                        <p key={i} className="text-sm sm:text-base text-gray-400 mb-2 sm:mb-3">{link}</p>
                    ))}
                </div>
                </div>
                <div className="mt-10 sm:mt-0 w-full flex-1">
                    <p className="text-base sm:text-lg text-white font-semibold mb-4 sm:mb-6">Contact Us</p>
                    {contacts.map((contact,i)=>(
                        <div key={i} className="flex mb-3">
                            <div className="flex items-center">
                            <contact.icon className="w-4 h-4 sm:w-5 sm:h-5 text-green-500"/>
                            </div>
                            <p className="ml-2 text-gray-400 text-sm sm:text-base">{contact.detail}</p>
                            </div>
                    ))}
                </div>
            </div>
            <div className="mt-10">
                <div className="h-0.25 w-full bg-gray-700"></div>
                <p className="mt-5 sm:mt-6 text-sm sm:text-base text-gray-400 text-center">© 2024 HummbleCare. All rights reserved. Licensed Healthcare Provider.</p>
            </div>
        </div>
    </div>
}

export default Footer;