import { Heart } from "lucide-react";
function FilledIconLabel({Icon, label}) {
    return <div className="flex items-center bg-green-100 w-fit px-3 sm:px-4 py-1 sm:py-2 rounded-full text-xs sm:text-sm">
        <Icon className="text-green-700 w-4 h-4" />
        <div className="ml-2 text-green-700 font-medium ">
          {label}
        </div>
      </div>
}
export default FilledIconLabel;