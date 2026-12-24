function ContactComponent({Icon, title, text, subtext}){
    return <div className="mb-8">
        <div className="flex">
            <div className="w-9 h-9 sm:w-12 sm:h-12 bg-green-100 p-2 sm:p-3 rounded-lg sm:rounded-xl border border-green-200">
                <Icon className="text-green-600 w-full h-full"/>
            </div>
            <div className="ml-4 text-sm sm:text-base">
                <p className="font-medium">{title}</p>
                <p className="text-gray-700">{text}</p>
                <p className="font-semibold text-green-700">{subtext}</p>
            </div>
        </div>
    </div>
}

export default ContactComponent