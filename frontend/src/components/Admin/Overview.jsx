import { Users, Film, DollarSign, Activity, TrendingUp, CircleCheckBig, CircleAlert } from "lucide-react";
import {useEffect, useState} from "react";

export default function Overview({ users, content }) {

    const [numActiveUsers, setNumActiveUsers] = useState(0);
    const [revenue, setRevenue] = useState(0);

    useEffect(() => {
        const getActiveUsers = () => {
            const activeUsers = users.filter((user) => {
                return user.status === "Active"
            });

            setNumActiveUsers(activeUsers.length);
        }

        const getRevenue = () => {
            const planData = []

            users.forEach((user) => {
                planData.push(user.plan);
            });

            const totalRevenue = planData.reduce((acc, cur) => {
                return acc + cur.price;
            }, 0);

            setRevenue(totalRevenue);
        }

        void getRevenue();
        void getActiveUsers();
    }, [users]);

    return (
        <div className="flex flex-col justify-start items-start bg-black w-[1230px] h-[660px] fixed top-[80px] left-[300px] overflow-x-hidden overflow-y-auto text-white border border-gray-200 px-10 gap-6 scroll-hide">
            <div className="flex items-start justify-between w-full pt-8 gap-4">
                <div className="flex flex-col items-start justify-center gap-4 p-6 min-w-[280px] rounded-[20px] bg-purple-600/20 text-purple-400 border border-purple-400/20">
                    <div className="flex items-center justify-between w-full">
                        <span className="bg-purple-600/30 p-3 rounded-[12px] border border-purple-400/20">
                            <Users width={"25px"} height={"25px"}/>
                        </span>
                        <p className="font-bold text-gray-300 text-[20px]">0%</p> {/*Hardcoded placeholder*/}
                    </div>

                    <div className="flex flex-col items-start justify-center w-full">
                        <h2 className="text-white font-bold text-[30px]">{users.length}</h2>
                        <p className="text-gray-400">Total Users</p>
                    </div>
                </div>

                <div className="flex flex-col items-start justify-center gap-4 p-6 min-w-[280px] rounded-[20px] bg-blue-600/20 text-blue-400 border border-blue-400/20">
                    <div className="flex items-center justify-between w-full">
                        <span className="bg-blue-600/30 p-3 rounded-[12px] border border-blue-400/20">
                            <Film/>
                        </span>
                        <p className="font-bold text-gray-300 text-[20px]">0 new</p>
                    </div>

                    <div className="flex flex-col items-start justify-center w-full">
                        <h2 className="text-white font-bold text-[30px]">{content.length}</h2>
                        <p className="text-gray-400">Total Content</p>
                    </div>
                </div>

                <div className="flex flex-col items-start justify-center gap-4 p-6 min-w-[280px] rounded-[20px] bg-green-600/20 text-green-400 border border-green-400/20">
                    <div className="flex items-center justify-between w-full">
                        <span className="bg-green-600/30 p-3 rounded-[12px] border border-green-400/20">
                            <DollarSign/>
                        </span>
                        <p className="font-bold text-gray-300 text-[20px]">0%</p>
                    </div>

                    <div className="flex flex-col items-start justify-center w-full">
                        <h2 className="text-white font-bold text-[30px]">R{revenue}</h2>
                        <p className="text-gray-400">Monthly Revenue</p>
                    </div>
                </div>

                <div className="flex flex-col items-start justify-center gap-4 p-6 min-w-[280px] rounded-[20px] bg-orange-600/20 text-orange-400 border border-orange-400/20">
                    <div className="flex items-center justify-between w-full">
                        <span className="bg-orange-600/30 p-3 rounded-[12px] border border-orange-400/20">
                            <Activity/>
                        </span>
                        <p className="font-bold text-gray-300 text-[20px]">0%</p>
                    </div>

                    <div className="flex flex-col items-start justify-center w-full">
                        <h2 className="text-white font-bold text-[30px]">{numActiveUsers}</h2>
                        <p className="text-gray-400">Active Users</p>
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-start gap-4 mt-6 w-full">
                <div className="flex flex-col items-start justify-between bg-gray-400/10 border border-gray-400/50 p-6 rounded-[20px]  w-[800px] h-[430px]">
                    <div className="flex items-center justify-start w-full gap-2">
                        <TrendingUp className="text-purple-400"/>
                        <h2 className="text-white font-bold text-[20px]">Platform Activity</h2>
                    </div>

                    <div className="flex flex-col items-start justify-center w-full gap-4">
                        <div className="flex items-center justify-start bg-gray-500/10 p-3 rounded-[15px] gap-4 w-full">
                            <span className="bg-green-600/30 p-2 rounded-[10px] border border-green-400/20">
                                <CircleCheckBig width={18} height={18} className="w-5 h-5 text-green-400" />
                            </span>

                            <div className="flex flex-col items-start justify-center w-full">
                                <h3 className="text-white font-semibold">New subscription: Premium Plan</h3>
                                <p className="text-gray-400 text-[12px]">Alex Rivera • 5 minutes ago</p>
                            </div>
                        </div>

                        <div className="flex items-center justify-start bg-gray-500/10 p-3 rounded-[15px] gap-4 w-full">
                            <span className="bg-blue-600/30 p-2 rounded-[10px] border border-blue-400/20">
                                <Film width={18} height={18} className="w-5 h-5 text-blue-400"/>
                            </span>

                            <div className="flex flex-col items-start justify-center w-full">
                                <h3 className="text-white font-semibold">Content uploaded: "Eclipse Dawn"</h3>
                                <p className="text-gray-400 text-[12px]">Admin Team • 15 minutes ago</p>
                            </div>
                        </div>

                        <div className="flex items-center justify-start bg-gray-500/10 p-3 rounded-[15px] gap-4 w-full">
                            <span className="bg-orange-600/30 p-2 rounded-[10px] border border-orange-400/20">
                                <CircleAlert width={18} height={18} className="w-5 h-5 text-orange-400"/>
                            </span>

                            <div className="flex flex-col items-start justify-center w-full">
                                <h3 className="text-white font-semibold">Support ticket: Billing issue</h3>
                                <p className="text-gray-400 text-[12px]">Sarah Chen • 1 hour ago</p>
                            </div>
                        </div>

                        <div className="flex items-center justify-start bg-gray-500/10 p-3 rounded-[15px] gap-4 w-full">
                            <span className="bg-purple-600/30 p-2 rounded-[10px] border border-purple-400/20">
                                <Users width={18} height={18} className="w-5 h-5 text-purple-400"/>
                            </span>

                            <div className="flex flex-col items-start justify-center w-full">
                                <h3 className="text-white font-semibold">50 new users registered</h3>
                                <p className="text-gray-400 text-[12px]">System • 2 hours ago</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col items-start justify-start gap-4  w-[430px] h-[430px] bg-gray-400/10 border border-gray-400/50 p-6 rounded-[20px]">
                    <h2 className="text-white font-bold text-[20px]">Quick Stats</h2>

                    <div className="flex flex-col items-start justify-center w-full pt-3 gap-4">
                        <div className="flex flex-col items-start justify-center w-full gap-2">
                            <div className="flex justify-between items-center w-full">
                                <p className="text-gray-500">Storage Used</p>
                                <span>68%</span>
                            </div>
                            <div className="w-full h-[8px] rounded-[2rem] bg-gray-700 relative">
                                <div className="bg-purple-600 h-[8px] w-[68%] rounded-[2rem] absolute"></div>
                            </div>
                        </div>

                        <div className="flex flex-col items-start justify-center w-full gap-2">
                            <div className="flex justify-between items-center w-full">
                                <p className="text-gray-500">Bandwidth</p>
                                <span>45%</span>
                            </div>
                            <div className="w-full h-[8px] rounded-[2rem] bg-gray-700 relative">
                                <div className="bg-green-400 h-[8px] w-[45%] rounded-[2rem] absolute"></div>
                            </div>
                        </div>

                        <div className="flex flex-col items-start justify-center w-full gap-2">
                            <div className="flex justify-between items-center w-full">
                                <p className="text-gray-500">CPU Usage</p>
                                <span>32%</span>
                            </div>
                            <div className="w-full h-[8px] rounded-[2rem] bg-gray-700 relative">
                                <div className="bg-blue-400 h-[8px] w-[32%] rounded-[2rem] absolute"></div>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col items-start justify-center w-full border-t border-t-gray-300 pt-3 gap-4">
                        <div className="flex justify-between items-center w-full">
                            <p className="text-gray-500">Server Status</p>
                            <div className="flex justify-center items-center gap-2">
                                <span className="bg-green-400 w-[12px] h-[12px] rounded-[50%] animate-pulse"></span>
                                <p className="text-green-400 font-bold">Online</p>
                            </div>
                        </div>

                        <div className="flex justify-between items-center w-full">
                            <p className="text-gray-500">Active Sessions</p>
                            <span className="text-white font-bold">12,456</span>
                        </div>

                        <div className="flex justify-between items-center w-full">
                            <p className="text-gray-500">Avg Response Time</p>
                            <span className="text-white font-bold">124ms</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex flex-col items-start justify-start gap-4  w-full bg-gray-400/10 border border-gray-400/50 p-6 rounded-[20px]">
                <h2 className="text-white font-bold text-[20px]">Top Performing Content</h2>

                <div></div>
            </div>
        </div>
    )
}