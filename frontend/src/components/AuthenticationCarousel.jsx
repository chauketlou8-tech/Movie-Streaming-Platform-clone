import { useState, useEffect } from "react";

export default function AuthenticationCarousel() {
    const [index, setIndex] = useState(0);

    const slides = [
        {
            image: "https://images.unsplash.com/photo-1739433437912-cca661ba902f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWElMjBtb3ZpZSUyMHRoZWF0ZXJ8ZW58MXx8fHwxNzY4MzczMTc5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            title: "Unlimited Entertainment",
            description:
                "Stream thousands of movies and TV shows anytime, anywhere on any device.",
        },
        {
            image: "https://images.unsplash.com/photo-1766267190781-73203979c4ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3Bjb3JuJTIwZW50ZXJ0YWlubWVudHxlbnwxfHx8fDE3Njg0MzY1NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            title: "Your Movie Night, Perfected",
            description:
                "From blockbusters to indie gems, find your next favorite film with personalized recommendations.",
        },
        {
            image: "https://images.unsplash.com/photo-1616469829941-c7200edec809?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlYW1pbmclMjB2aWRlbyUyMHNjcmVlbnxlbnwxfHx8fDE3Njg0MzY1NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            title: "Watch Anywhere",
            description:
                "Enjoy seamless streaming on your TV, laptop, tablet, or phone with HD & 4K quality.",
        },
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % slides.length);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="w-full min-h-screen sticky top-0 flex flex-col justify-center items-center bg-cover bg-center carousel-hidden-md"
            style={{
                 backgroundImage: `url(${slides[index].image})`,
                 transition: "all 1s ease-in-out",
             }}
        >

            <div className="absolute inset-0 z-10">
                {slides.map((slide, i) => (
                    <div key={i} className={`absolute inset-0 flex flex-col justify-center items-center gap-3 transition-all duration-1000 ${i === index ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"}`}>
                        <h2 className="text-white text-5xl font-bold">
                            {slide.title}
                        </h2>
                        <p className="text-white text-center max-w-3/4 mt-2">
                            {slide.description}
                        </p>
                    </div>
                ))}
            </div>


            <div className="progress flex justify-between items-center gap-3 pt-25 mt-50">
                {slides.map((_, i) => (
                    <span key={i} style={{transition: "all 0.35s ease"}} className={`${i === index ? "w-10 h-2.5 rounded-4xl bg-white" : "w-3 h-3 rounded-full bg-white/20"} `}></span>
                ))}
            </div>

            <div  key={index} className="absolute inset-0 bg-white/20 transition-opacity duration-1000 z-0"/>
        </div>
    );
}
