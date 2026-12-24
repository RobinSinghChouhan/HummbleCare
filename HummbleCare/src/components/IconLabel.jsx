function IconLabel({Icon, label}) {
    return <div className="flex text-xs sm:text-sm items-center">
        <Icon className="text-green-700 w-4 h-4"/>
        <p className="ml-2 sm:ml-3">{label}</p>
    </div>
}

export default IconLabel;