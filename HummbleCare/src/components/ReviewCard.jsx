import { Quote, Star } from "lucide-react";

function getInitial({name}) {
    let parts = name.split(" ");
    let val = "";
    for(let word of parts)
    {
        if(word.length>0)
        {
            val+=word.charAt(0).toUpperCase();
        }
    }
    return val;
}

function ReviewCard({stars,description,name,subtext,focused = false}) {

    const starElement = [];
    for(let i=0;i<stars;i++)
    {
        starElement.push(<Star key={i} stroke="2" fill="oklch(85.2% 0.199 91.936)" className="text-yellow-500 w-4 h-4 sm:w-5 sm:h-5 mr-1"/>)
    }

    return <div className={`h-full border border-green-200 p-5 sm:p-6 rounded-2xl transition-all duration-500 ${focused ? "sm:scale-105 shadow-lg border-green-300" : "sm:scale-95 bg-white"}`}>
        <div className="flex">
        {starElement}
        </div>
        <div className="flex mt-4 sm:mt-6 h-fit">
            <div><Quote className="text-green-200 w-5 h-5 sm:w-7 sm:h-7"/></div>
            <div className="text-base sm:text-lg ml-2 text-gray-700 italic leading-7">{description}</div>
        </div>
        <div className="h-0.25 w-full px-10 bg-gray-200 mt-2"/>
        <div className="flex mt-4">
            <div className="flex bg-gradient-to-br from-green-400 to-green-700 h-9 w-9 sm:h-12 sm:w-12 rounded-full items-center justify-center">
                <p className="text-white text-sm sm:text-lg">{getInitial({name})}</p>
            </div>
            <div className="ml-5 flex flex-col justify-center">
                <div className="text-sm sm:text-base font-semibold">{name}</div>
                <div className="text-sm sm:text-base text-gray-700">{subtext}</div>
            </div>
        </div>
    </div>
}

export default ReviewCard;