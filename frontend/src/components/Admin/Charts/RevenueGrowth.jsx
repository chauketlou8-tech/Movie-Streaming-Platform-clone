"use client"
import { useState, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";

export default function RevenueGrowth() {
    const [revenueData, setRevenueData] = useState([]);

    useEffect(() => {
        const getRevenueData = async () => {
            const currentMonth = new Date().getMonth();
            const res = await fetch("/api/charts/revenue");
            let data = await res.json();

            currentMonth <= 5 ? data = data.slice(0, 6) : data = data.slice(6, );

            const formatRevenueData = data.map(d => ({
                month: d.month,
                revenue: d.revenue === "N/A" ? 0 : Number(d.revenue),
            }));

            const formattedMonths = formatRevenueData.map(item => ({
                month: item.month.slice(0,3).toUpperCase(),
                revenue: Number(item.revenue),
            }));

            setRevenueData(formattedMonths);
        };

        void getRevenueData();

        const interval = setInterval(() => {
            void getRevenueData();
        }, 5000);
    }, []);

    if (revenueData.length === 0) {
        return <div className="w-full h-full flex justify-center items-center">
            <p className="text-white text-lg animate-pulse opacity-20">Loading...</p>
        </div>;
    }

    return (
        <div className="flex justify-center items-center w-full h-full pt-6 pr-6">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData}>
                    <CartesianGrid stroke="#eee" strokeWidth={0.25} />
                    <XAxis dataKey="month"/>
                    <YAxis tickCount={20} />
                    <Line
                        type="monotone"
                        dataKey="revenue"
                        stroke="#666"
                        strokeWidth={2}
                        dot={false}
                        activeDot={false}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}


