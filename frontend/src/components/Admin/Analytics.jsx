import { useState, useEffect } from "react";
import {TrendingUp, Eye, Timer, Users, DollarSign, Film, Star, Activity } from "lucide-react";
import UserGrowth from "./Charts/UserGrowth.jsx"
import RevenueGrowth from "./Charts/RevenueGrowth.jsx";

export default function Analytics({ users }) {

    const [activePeriod, setActivePeriod] = useState(0);
    const [revenue, setRevenue] = useState(0);
    const [numActiveUsers, setNumActiveUsers] = useState(0);

    const periods = ["7 Days", "30 Days", "90 Days", "1 Year"];

    useEffect(() => {
        const calculateRevenue = () => {
            let revenue = 0;

            users.forEach((user) => {
                revenue += Number(user.plan.price)
            });

            setRevenue(revenue);
        }

        const getActiveUsers = () => {
            const activeUsers = users.filter((user) => {
                return user.status === "Active"
            });

            setNumActiveUsers(activeUsers.length);
        }

        void calculateRevenue();
        void getActiveUsers();
    }, [users]);

    const genres = ["Action", "Comedy", "Drama", "Thriller", "Sci-Fi", "Romance"];
    const countries = [
        {
            name: "South Africa",
            users: "12,450",
            Percentage: "42"
        },
        {
            name: "Nigeria",
            users: "5,680",
            Percentage: "19"
        },
        {
            name: "Kenya",
            users: "3,120",
            Percentage: "14"
        },
        {
            name: "Ghana",
            users: "2,890",
            Percentage: "11"
        },
        {
            name: "Egypt",
            users: "1,200",
            Percentage: "10"
        },
        {
            name: "Other",
            users: "12,450",
            Percentage: "4"
        }
    ]

    return (
        <div className="flex flex-col justify-start items-start bg-black w-[1230px] h-[660px] fixed top-[80px] left-[300px] overflow-x-hidden overflow-y-auto text-white border border-gray-200 px-10 pb-6 gap-6 scroll-hide">
            <div className="flex items-center justify-between w-full">
                <div className="flex flex-col items-start justify-between p-6">
                    <h2 className="text-white font-[900] leading-tight text-[25px]">
                        Analytics Dashboard
                    </h2>
                    <p className="text-gray-400">
                        Platform insights and performance metrics
                    </p>
                </div>

                <div className="flex items-center justify-start gap-6">
                    {periods.map((period, idx) => (
                        <span key={idx} onClick={() => setActivePeriod(idx)} className={`${activePeriod === idx ? "bg-purple-600 border-gray-400/20" : "bg-gray-400/40 border-gray-400/20"} px-4 py-2 rounded-[10px] border cursor-pointer`}>
                            <p className="text-white/90 font-semibold">
                                {period}
                            </p>
                        </span>
                    ))}
                </div>
            </div>

            <div className="flex items-start justify-between w-full gap-4">
                <div className="flex flex-col items-start justify-center gap-4 p-6 min-w-[280px] rounded-[20px] bg-green-600/20 text-green-400 border border-green-400/20">
                    <div className="flex items-center justify-between w-full">
                        <span className="bg-green-600/30 p-3 rounded-[12px] border border-green-400/20">
                            <TrendingUp width={"25px"} height={"25px"}/>
                        </span>
                        <p className="font-bold text-gray-300 text-[20px]">0%</p> {/*Hardcoded placeholder*/}
                    </div>

                    <div className="flex flex-col items-start justify-center w-full">
                        <h2 className="text-white font-bold text-[30px]">{`R${revenue}`}</h2>
                        <p className="text-gray-400">Monthly Revenue</p>
                    </div>
                </div>

                <div className="flex flex-col items-start justify-center gap-4 p-6 min-w-[280px] rounded-[20px] bg-blue-600/20 text-blue-400 border border-blue-400/20">
                    <div className="flex items-center justify-between w-full">
                        <span className="bg-blue-600/30 p-3 rounded-[12px] border border-blue-400/20">
                            <Users/>
                        </span>
                        <p className="font-bold text-gray-300 text-[20px]">0 new</p>
                    </div>

                    <div className="flex flex-col items-start justify-center w-full">
                        <h2 className="text-white font-bold text-[30px]">{numActiveUsers}</h2>
                        <p className="text-gray-400">Active Users</p>
                    </div>
                </div>

                <div className="flex flex-col items-start justify-center gap-4 p-6 min-w-[280px] rounded-[20px] bg-purple-600/20 text-purple-400 border border-purple-400/20">
                    <div className="flex items-center justify-between w-full">
                        <span className="bg-purple-600/30 p-3 rounded-[12px] border border-purple-400/20">
                            <Eye/>
                        </span>
                        <p className="font-bold text-gray-300 text-[20px]">0%</p>
                    </div>

                    <div className="flex flex-col items-start justify-center w-full">
                        <h2 className="text-white font-bold text-[30px]">1</h2>
                        <p className="text-gray-400">Total Views</p>
                    </div>
                </div>

                <div className="flex flex-col items-start justify-center gap-4 p-6 min-w-[280px] rounded-[20px] bg-orange-600/20 text-orange-400 border border-orange-400/20">
                    <div className="flex items-center justify-between w-full">
                        <span className="bg-orange-600/30 p-3 rounded-[12px] border border-orange-400/20">
                            <Timer/>
                        </span>
                        <p className="font-bold text-gray-300 text-[20px]">0%</p>
                    </div>

                    <div className="flex flex-col items-start justify-center w-full">
                        <h2 className="text-white font-bold text-[30px]">1</h2>
                        <p className="text-gray-400">Watch Hours</p>
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-start gap-4 w-full mt-4">
                <div className="flex flex-col items-start justify-between bg-gray-400/10 border border-gray-400/50 p-6 rounded-[20px]  w-[50%] h-[430px]">
                    <div className="flex items-center justify-start w-full gap-2">
                        <DollarSign className="text-green-400"/>

                        <h2 className="text-white font-[900] leading-tight text-[22px]">
                            Revenue Growth
                        </h2>
                    </div>

                    <RevenueGrowth />
                </div>

                <div className="flex flex-col items-start justify-start bg-gray-400/10 border border-gray-400/50 p-6 rounded-[20px]  w-[50%] h-[430px]">
                    <div className="flex flex-col items-center justify-start w-full gap-2 border-b border-b-gray-400/30">
                        <div className="flex items-center justify-start w-full gap-2">
                            <Users className="text-blue-400"/>

                            <h2 className="text-white font-[900] leading-tight text-[22px]">
                                User Growth Trend
                            </h2>
                        </div>

                        <UserGrowth/>
                    </div>

                    <div className="flex justify-center items-center w-full h-[100%] gap-6 pt-4">
                        <div className="flex items-center justify-start gap-2">
                            <span className="w-[14px] h-[14px] bg-[#22c55e] rounded-[50%]"></span>
                            <p>Active</p>
                        </div>

                        <div className="flex items-center justify-start gap-2">
                            <span className="w-[14px] h-[14px] bg-[#3b82f6] rounded-[50%]"></span>
                            <p>New</p>
                        </div>

                        <div className="flex items-center justify-start gap-2">
                            <span className="w-[14px] h-[14px] bg-[#ef4444] rounded-[50%]"></span>
                            <p>Inactive</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-start gap-4 w-full mt-4">
                <div className="flex flex-col items-start justify-start bg-gray-400/10 border border-gray-400/50 p-6 rounded-[20px] gap-8 w-[800px] h-[430px]">
                    <div className="flex items-center justify-start w-full gap-2">
                        <Film className="text-purple-400"/>
                        <h2 className="text-white font-[900] leading-tight text-[22px]">
                            Content Performance by Genre
                        </h2>
                    </div>

                    <div className="flex flex-col items-center justify-start w-full gap-4">
                        <div className="flex flex-col items-center justify-center w-full gap-3">
                            <div className="flex items-center justify-between w-full gap-2">
                                <div>
                                    <h2 className="text-white font-semibold leading-tight text-[16px]">
                                        Action
                                    </h2>
                                </div>

                                <div className='flex items-center justify-end gap-3'>
                                    <span>
                                        <p className="text-[14px] text-gray-400">
                                            456K views
                                        </p>
                                    </span>

                                    <span>
                                        <p className="text-[14px] text-gray-400">
                                            123K hours
                                        </p>
                                    </span>
                                </div>
                            </div>

                            <div className="w-full h-[8px] rounded-[2rem] bg-gray-700 relative">
                                <div className="bg-linear-to-l from-blue-600 to-purple-600 h-[8px] w-[100%] rounded-[2rem] absolute"></div>
                            </div>
                        </div>

                        <div className="flex flex-col items-center justify-center w-full gap-3">
                            <div className="flex items-center justify-between w-full gap-4">
                                <div>
                                    <h2 className="text-white font-semibold leading-tight text-[16px]">
                                        Drama
                                    </h2>
                                </div>

                                <div className='flex items-center justify-end gap-3'>
                                    <span>
                                        <p className="text-[14px] text-gray-400">
                                            389K views
                                        </p>
                                    </span>

                                    <span>
                                        <p className="text-[14px] text-gray-400">
                                            98K hours
                                        </p>
                                    </span>
                                </div>
                            </div>

                            <div className="w-full h-[8px] rounded-[2rem] bg-gray-700 relative">
                                <div className="bg-linear-to-l from-blue-600 to-purple-600 h-[8px] w-[90%] rounded-[2rem] absolute"></div>
                            </div>
                        </div>

                        <div className="flex flex-col items-center justify-center w-full gap-3">
                            <div className="flex items-center justify-between w-full gap-2">
                                <div>
                                    <h2 className="text-white font-semibold leading-tight text-[16px]">
                                        Sci-Fi
                                    </h2>
                                </div>

                                <div className='flex items-center justify-end gap-3'>
                                    <span>
                                        <p className="text-[14px] text-gray-400">
                                            334K views
                                        </p>
                                    </span>

                                    <span>
                                        <p className="text-[14px] text-gray-400">
                                            87K hours
                                        </p>
                                    </span>
                                </div>
                            </div>

                            <div className="w-full h-[8px] rounded-[2rem] bg-gray-700 relative">
                                <div className="bg-linear-to-l from-blue-600 to-purple-600 h-[8px] w-[60%] rounded-[2rem] absolute"></div>
                            </div>
                        </div>

                        <div className="flex flex-col items-center justify-center w-full gap-3">
                            <div className="flex items-center justify-between w-full gap-2">
                                <div>
                                    <h2 className="text-white font-semibold leading-tight text-[16px]">
                                        Comedy
                                    </h2>
                                </div>

                                <div className='flex items-center justify-end gap-3'>
                                    <span>
                                        <p className="text-[14px] text-gray-400">
                                            289K views
                                        </p>
                                    </span>

                                    <span>
                                        <p className="text-[14px] text-gray-400">
                                            76K hours
                                        </p>
                                    </span>
                                </div>
                            </div>

                            <div className="w-full h-[8px] rounded-[2rem] bg-gray-700 relative">
                                <div className="bg-linear-to-l from-blue-600 to-purple-600 h-[8px] w-[40%] rounded-[2rem] absolute"></div>
                            </div>
                        </div>

                        <div className="flex flex-col items-center justify-center w-full gap-3">
                            <div className="flex items-center justify-between w-full gap-2">
                                <div>
                                    <h2 className="text-white font-semibold leading-tight text-[16px]">
                                        Thriller
                                    </h2>
                                </div>

                                <div className='flex items-center justify-end gap-3'>
                                    <span>
                                        <p className="text-[14px] text-gray-400">
                                            234K views
                                        </p>
                                    </span>

                                    <span>
                                        <p className="text-[14px] text-gray-400">
                                            65K hour
                                        </p>
                                    </span>
                                </div>
                            </div>

                            <div className="w-full h-[8px] rounded-[2rem] bg-gray-700 relative">
                                <div className="bg-linear-to-l from-blue-600 to-purple-600 h-[8px] w-[30%] rounded-[2rem] absolute"></div>
                            </div>
                        </div>

                        <div className="flex flex-col items-center justify-center w-full gap-3">
                            <div className="flex items-center justify-between w-full gap-2">
                                <div>
                                    <h2 className="text-white font-semibold leading-tight text-[16px]">
                                        Romance
                                    </h2>
                                </div>

                                <div className='flex items-center justify-end gap-3'>
                                    <span>
                                        <p className="text-[14px] text-gray-400">
                                            198K views
                                        </p>
                                    </span>

                                    <span>
                                        <p className="text-[14px] text-gray-400">
                                            54K hours
                                        </p>
                                    </span>
                                </div>
                            </div>

                            <div className="w-full h-[8px] rounded-[2rem] bg-gray-700 relative">
                                <div className="bg-linear-to-l from-blue-600 to-purple-600 h-[8px] w-[10%] rounded-[2rem] absolute"></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col items-start justify-start gap-4  w-[430px] h-[430px] bg-gray-400/10 border border-gray-400/50 p-6 rounded-[20px]">
                    <div className="flex items-center justify-start w-full gap-2">
                        <h2 className="text-white font-[900] leading-tight text-[22px]">
                            Device Usage
                        </h2>
                    </div>

                    <div className="flex flex-col items-center justify-start w-full gap-4 pb-6 border-b border-b-gray-400/50">
                        <div className="flex flex-col items-center justify-center w-full gap-3">
                            <div className="flex items-center justify-between w-full gap-2">
                                <h2 className="text-white font-semibold leading-tight text-[16px]">Mobile</h2>
                                <p className="font-bold text-purple-500">45%</p>
                            </div>

                            <div className="w-full h-[8px] rounded-[2rem] bg-gray-700 relative">
                                <div className="bg-purple-500 h-[8px] w-[45%] rounded-[2rem] absolute"></div>
                            </div>
                        </div>

                        <div className="flex flex-col items-center justify-center w-full gap-3">
                            <div className="flex items-center justify-between w-full gap-2">
                                <h2 className="text-white font-semibold leading-tight text-[16px]">Desktop</h2>
                                <p className="font-bold text-blue-500">32%</p>
                            </div>

                            <div className="w-full h-[8px] rounded-[2rem] bg-gray-700 relative">
                                <div className="bg-blue-500 h-[8px] w-[32%] rounded-[2rem] absolute"></div>
                            </div>
                        </div>

                        <div className="flex flex-col items-center justify-center w-full gap-3">
                            <div className="flex items-center justify-between w-full gap-2">
                                <h2 className="text-white font-semibold leading-tight text-[16px]">Tablet</h2>
                                <p className="font-bold text-green-500">15%</p>
                            </div>

                            <div className="w-full h-[8px] rounded-[2rem] bg-gray-700 relative">
                                <div className="bg-green-500 h-[8px] w-[15%] rounded-[2rem] absolute"></div>
                            </div>
                        </div>

                        <div className="flex flex-col items-center justify-center w-full gap-3">
                            <div className="flex items-center justify-between w-full gap-2">
                                <h2 className="text-white font-semibold leading-tight text-[16px]">TV</h2>
                                <p className="font-bold text-orange-400">8%</p>
                            </div>

                            <div className="w-full h-[8px] rounded-[2rem] bg-gray-700 relative">
                                <div className="bg-orange-400 h-[8px] w-[8%] rounded-[2rem] absolute"></div>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between w-full gap-3 pt-2">
                        <p className="text-[14px] text-gray-400">Total Devices</p>
                        <h2 className="text-white font-semibold leading-tight text-[16px]">48,234</h2>
                    </div>
                </div>
            </div>

            <div className="flex flex-col items-start justify-start gap-4  w-full min-h-[480px] bg-gray-400/10 border border-gray-400/50 p-6 rounded-[20px]">
                <div className="flex items-center justify-start w-full gap-2">
                    <h2 className="text-white font-[900] leading-tight text-[22px]">
                        Top Regions
                    </h2>
                </div>

                <div className="w-full">
                    <table className="w-full table-fixed">
                        <thead>
                        <tr className="border-b border-gray-400/30">
                            <th className="p-4 text-left ">Country</th>
                            <th className="p-4 text-left ">Users</th>
                            <th className="p-4 text-left ">Percentage</th>
                            <th className="p-4 text-left ">Distribution</th>
                        </tr>
                        </thead>

                        <tbody>
                        {countries.map((country) => (
                            <tr key={country.name} className="border-t border-gray-400/20 hover:bg-gray-400/20">
                                <td className="p-4">{country.name}</td>
                                <td className="p-4">{country.users}</td>
                                <td className="p-4 text-purple-400 font-bold">{country.Percentage}%</td>
                                <td className="p-4">
                                    <div className="w-[100px] h-[10px] rounded-[2rem] bg-gray-700 relative">
                                        <div className="bg-linear-to-l from-blue-600 to-purple-600 h-[8px] rounded-[2rem] absolute" style={{ width: `${country.Percentage}%` }}/>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="flex items-start justify-between w-full gap-4">
                <div className="flex flex-col items-start justify-start gap-5  w-[32%] h-[140px] bg-gray-400/10 border border-gray-400/50 p-6 rounded-[20px]">
                    <div className="flex items-center justify-start w-full gap-4">
                        <span className="bg-green-500/30 p-2 rounded-[10px]">
                            <Timer className="text-green-500"/>
                        </span>

                        <div>
                            <h2 className="text-white font-[800] leading-tight text-[25px]">94.2%</h2>
                            <p className='text-gray-500 text-[12px]'>Completion Rate</p>
                        </div>
                    </div>

                    <div className="w-full h-[8px] rounded-[2rem] bg-gray-700 relative">
                        <div className="bg-green-500 h-[8px] w-[94%] rounded-[2rem] absolute"></div>
                    </div>
                </div>

                <div className="flex flex-col items-start justify-start gap-4  w-[32%] h-[140px] bg-gray-400/10 border border-gray-400/50 p-6 rounded-[20px]">
                    <div className="flex items-center justify-start w-full gap-4">
                        <span className="bg-blue-500/30 p-2 rounded-[10px]">
                            <Star className="text-blue-500"/>
                        </span>

                        <div>
                            <h2 className="text-white font-[800] leading-tight text-[25px]">4.8</h2>
                            <p className='text-gray-500 text-[12px]'>Avg. Rating</p>
                        </div>
                    </div>

                    <div className="flex justify-start items-center w-full">
                        <span><Star fill={"gold"} className="text-yellow-500 w-[18px] h-[18px]"/></span>
                        <span><Star fill={"gold"} className="text-yellow-500 w-[18px] h-[18px]"/></span>
                        <span><Star fill={"gold"} className="text-yellow-500 w-[18px] h-[18px]"/></span>
                        <span><Star fill={"gold"} className="text-yellow-500 w-[18px] h-[18px]"/></span>
                        <span><Star fill={"gold"} className="text-yellow-500 w-[18px] h-[18px]"/></span>
                    </div>
                </div>

                <div className="flex flex-col items-start justify-start w-[32%] h-[140px] bg-gray-400/10 border border-gray-400/50 p-6  gap-4 rounded-[20px]">
                    <div className="flex items-center justify-start w-full gap-4">
                        <span className="bg-purple-500/30 p-2 rounded-[10px]">
                            <Activity className="text-purple-500"/>
                        </span>

                        <div>
                            <h2 className="text-white font-[800] leading-tight text-[25px]">3.2hr</h2>
                            <p className='text-gray-500 text-[12px]'>Avg. Session</p>
                        </div>
                    </div>

                    <div>
                        <p className="text-green-400 font-[800] text-[12px]">+15% from last month</p>
                    </div>
                </div>
            </div>
        </div>
    )
}