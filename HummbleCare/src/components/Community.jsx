import { Clock, Shield, Star, Users } from "lucide-react";

const metrics = [
    // {
    //     icon: Users,
    //     heading: "250+",
    //     title: "Families Served",
    //     description: "Trusted by hundreds of families"
    // },

    // {
    //     icon: Star,
    //     heading: "4.9",
    //     title: "Average Rating",
    //     description: "Based on family feedback"
    // },

    {
        icon: Clock,
        heading: "10+",
        title: "Years Experience",
        description: "Dedicated to senior care"
    },

    {
        icon: Shield,
        heading: "100%",
        title: "Licensed Staff",
        description: "Fully certified professionals"
    }
]

function Community() {
    return <section id="about" className="scroll-mt-20">
        <div className="px-5 py-10 sm:py-16 bg-gradient-to-br from-0 to-green-100 justify-items-center text-center">
            <p className="text-2xl sm:text-4xl font-semibold">Trusted by Families across the Community</p>
            <p className="mt-5 sm:mt-7 text-base sm:text-lg text-gray-600">Our Commitment to excellence shows in every aspect of our care services.</p>
            <div className="grid grid-cols-2 sm:grid-cols-2 mt-5 sm:mt-10 gap-6 sm:gap-12">
                {metrics.map((metric,i)=>(
                    <div key={i} className="py-2 sm:py-4 px-4 sm:px-8 flex flex-col items-center">
                        <div className="shadow-md bg-white h-12 w-12 sm:h-14 sm:w-14 rounded-xl p-3 justify-items-center">
                            <metric.icon className="text-green-700 w-full h-full"/>
                        </div>
                        <p className="text-lg sm:text-2xl mt-4 font-semibold">{metric.heading}</p>
                        <p className="text-base sm:text-lg text-gray-800">{metric.title}</p>
                        <p className="text-sm sm:text-base text-gray-700 text-center">{metric.description}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
}

export default Community;