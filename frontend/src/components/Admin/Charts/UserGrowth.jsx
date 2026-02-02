"use client"
import { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, CartesianGrid, Tooltip } from "recharts";

export default function UserGrowth() {
    const [userData, setUserData] = useState([]);

    useEffect(() => {
        async function fetchData() {
            try {
                const res = await fetch("/api/charts/growth");
                const data = await res.json();

                const formatGrowthData = data.map(d => ({
                    "week": d.week,
                    "total": d.total === "N/A" ? 0 : Number(d.total),
                    "active": d.active === "N/A" ? 0 : Number(d.active),
                    "new": d.new === "N/A" ? 0 : Number(d.new),
                    "inactive": d.total === "N/A" ? 0 : Number(d.inactive),
                }));

                setUserData(formatGrowthData);
            }
            catch (e) {
                console.error(e);
            }
        }
        void fetchData();
    }, []);

    if(userData.length === 0) {
        return <div className="w-full h-full flex justify-center items-center">
            <p className="text-white text-lg animate-pulse opacity-20">Loading...</p>
        </div>;
    }

    return (
        <div className="flex justify-center items-center w-full h-full pt-6 pr-6">
            <ResponsiveContainer width="100%" height={280}>
                <BarChart data={userData}>
                    <Tooltip
                        cursor={false}
                        contentStyle={{
                            backgroundColor: "transparent",
                            position: "fixed",
                            top: "240px",
                            right: "55px",
                        }}
                    />
                    <CartesianGrid stroke="#eee" strokeWidth={0.25} />
                    <XAxis dataKey="week" />
                    <YAxis
                        domain={[0, dataMax => Math.ceil(dataMax / 10) * 10]}
                        tickCount={20}
                    />
                    <Bar dataKey="active" fill="#22c55e" />
                    <Bar dataKey="new" fill="#3b82f6" />
                    <Bar dataKey="inactive" fill="#ef4444" />
                </BarChart>

            </ResponsiveContainer>

        </div>
    )
}