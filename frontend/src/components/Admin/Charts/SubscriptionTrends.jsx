import { useState, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";

export default function SubscriptionTrends() {

    const [subscriptionData, setSubscriptionData] = useState([]);

    useEffect(() => {
        const getSubscriptionData = async () => {
            try {

                const res = await fetch("/api/charts/subscriptions");
                let data = await res.json();

                const currentMonth = new Date().getMonth();

                currentMonth <= 5 ? data = data.slice(0, 6) : data = data.slice(6, );

                const formatSubscriptionData = data.map(d => ({
                    month: d.month,
                    basic: d.basic === "N/A" ? 0 : Number(d.basic),
                    standard: d.standard === "N/A" ? 0 : Number(d.standard),
                    premium: d.premium === "N/A" ? 0 : Number(d.premium),
                }));

                setSubscriptionData(formatSubscriptionData);
            }
            catch(e) {
                console.log(e);
                setSubscriptionData([]);
                return null;
            }
        }

        void getSubscriptionData()
    }, [])

    if (Object.keys(subscriptionData).length === 0) {
        return <div className="w-full h-full flex justify-center items-center">
            <p className="text-white text-lg animate-pulse opacity-20">Loading...</p>
        </div>;
    }

    return (
        <ResponsiveContainer width="100%" height={300}>
            <LineChart data={subscriptionData}>
                <CartesianGrid stroke="#ffffff20" strokeWidth={0.25} />
                <XAxis dataKey="month" />
                <YAxis tickCount={20} ticks={[2, 4, 6, 8, 10]} />

                <Line type="monotone" dataKey="basic" stroke="#22c55e" strokeWidth={2} dot={false} activeDot={false} />

                <Line type="monotone" dataKey="standard" stroke="#3b82f6" strokeWidth={2} dot={false} activeDot={false} />

                <Line type="monotone" dataKey="premium" stroke="#a855f7" strokeWidth={2} dot={false} activeDot={false} />
            </LineChart>
        </ResponsiveContainer>
    )
}