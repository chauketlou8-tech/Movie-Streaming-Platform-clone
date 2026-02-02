import { useState, useEffect } from "react";
import {Download, Database, Activity, Clock3, Film, DollarSign, CircleCheck} from "lucide-react";
import getStorageData from "../../admin/getStorageData.js";

export default function DatabasePage() {

    const [DBData, setDBData] = useState({});
    const [userDBData, setUserDBData] = useState({});
    const [contentDBData, setContentDBData] = useState({});
    const [subscriptionsDBData, setSubscriptionsDBData] = useState({});

    useEffect(() => {
        const setStorageData = async () => {
            try{
                const data = await getStorageData();

                setDBData(data.database);
                setUserDBData(data.users);
                setContentDBData(data.content);
                setSubscriptionsDBData(data.subscriptions);
            }
            catch(err){
                console.error(err);
                return null;
            }
        }

        void setStorageData();
    }, []);

    function timeAgo(date) {
        const now = new Date();
        const seconds = Math.floor((now - new Date(date)) / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);
        const weeks = Math.floor(days / 7);
        const months = Math.floor(days / 30);
        const years = Math.floor(days / 365);

        if (seconds === 0) return "just now"

        if (seconds < 60 && seconds > 0) return `${seconds} second${seconds !== 1 ? "s" : ""} ago`;

        if (minutes < 60) return `${minutes} minute${minutes !== 1 ? "s" : ""} ago`;

        if (hours < 24) return `${hours} hour${hours !== 1 ? "s" : ""} ago`;

        if (days < 7) return `${days} day${days !== 1 ? "s" : ""} ago`;

        if (weeks < 4) return `${weeks} week${weeks !== 1 ? "s" : ""} ago`;

        if (months < 12) return `${months} month${months !== 1 ? "s" : ""} ago`;

        return `${years} year${years !== 1 ? "s" : ""} ago`;
    }


    return (
        <div className="flex flex-col justify-start items-start bg-black w-[1230px] h-[660px] fixed top-[80px] left-[300px] overflow-x-hidden overflow-y-auto text-white border border-gray-200 px-10 gap-6 scroll-hide">
            <div className="flex items-center justify-between w-full">
                <div className="flex flex-col items-start justify-between p-6">
                    <h2 className="text-white font-[900] leading-tight text-[25px]">
                        Database Management
                    </h2>
                    <p className="text-gray-400">
                        Monitor and manage database operations
                    </p>
                </div>

                <div className="flex items-center justify-start gap-2">
                    <span className="flex items-center justify-center gap-2 bg-gray-400/10 px-4 py-2 rounded-[10px] hover:bg-gray-400/15">
                        <Download className={"w-[16px] h-[16px]"}/>
                        <p>Backup</p>
                    </span>
                    <span className={"bg-purple-500 px-4 py-2 rounded-[10px]"}>Optimize</span>
                </div>
            </div>

            <div className="flex items-start justify-between w-full gap-4">
                <div className="flex flex-col items-start justify-center gap-4 p-6 min-w-[280px] rounded-[20px] bg-blue-600/20 text-blue-400 border border-blue-400/20">
                    <div className="flex items-center justify-between w-full">
                        <span className="bg-blue-600/30 p-3 rounded-[12px] border border-blue-400/20">
                            <Database width={"25px"} height={"25px"}/>
                        </span>
                        <span className="bg-blue-600/30 px-4 py-1 rounded-[20px] text-[14px] font-bold border border-blue-400/20">
                            Active
                        </span>
                    </div>

                    <div className="flex flex-col items-start justify-center w-full">
                        <h2 className="text-white font-bold text-[30px]">{`${DBData.totalSizeGB} GB`}</h2>
                        <p className="text-gray-400">Total Size</p>
                    </div>
                </div>

                <div className="flex flex-col items-start justify-center gap-4 p-6 min-w-[280px] rounded-[20px] bg-green-600/20 text-green-400 border border-green-400/20">
                    <div className="flex items-center justify-between w-full">
                        <span className="bg-green-600/30 p-3 rounded-[12px] border border-green-400/20">
                            <Activity/>
                        </span>

                        <span className="bg-green-600/30 px-4 py-1 rounded-[20px] text-[14px] font-bold border border-green-400/20">
                            0%
                        </span>
                    </div>

                    <div className="flex flex-col items-start justify-center w-full">
                        <h2 className="text-white font-bold text-[30px]">{DBData.queriesPerSecond}</h2>
                        <p className="text-gray-400">Queries/sec</p>
                    </div>
                </div>

                <div className="flex flex-col items-start justify-center gap-4 p-6 min-w-[280px] rounded-[20px] bg-purple-600/20 text-purple-400 border border-purple-400/20">
                    <div className="flex items-center justify-between w-full">
                        <span className="bg-purple-600/30 p-3 rounded-[12px] border border-purple-400/20">
                            <Clock3/>
                        </span>
                        <span className="bg-purple-600/30 px-4 py-1 rounded-[20px] text-[14px] font-bold border border-purple-400/20">
                            Healthy
                        </span>
                    </div>

                    <div className="flex flex-col items-start justify-center w-full">
                        <h2 className="text-white font-bold text-[30px]">23ms</h2>
                        <p className="text-gray-400">Avg Query Time</p>
                    </div>
                </div>

                <div className="flex flex-col items-start justify-center gap-4 p-6 min-w-[280px] rounded-[20px] bg-orange-600/20 text-orange-400 border border-orange-400/20">
                    <div className="flex items-center justify-between w-full">
                        <span className="bg-orange-600/30 p-3 rounded-[12px] border border-orange-400/20">
                            <Download/>
                        </span>
                        <span className="bg-orange-600/30 px-4 py-1 rounded-[20px] text-[14px] font-bold border border-orange-400/20">
                            Daily
                        </span>
                    </div>

                    <div className="flex flex-col items-start justify-center w-full">
                        <h2 className="text-white font-bold text-[30px]">12</h2>
                        <p className="text-gray-400">Backups</p>
                    </div>
                </div>
            </div>

            <div className="flex flex-col items-start justify-start gap-4  w-full h-fit bg-gray-400/10 border border-gray-400/50 p-6 rounded-[20px]">
                <div className="flex flex-col items-start justify-center w-full gap-2">
                    <h2 className="text-white font-[900] leading-tight text-[22px]">
                        Database Tables
                    </h2>
                    <p className="text-gray-400 text-[16px]">Overview of all tables and their sizes</p>
                </div>

                <div className="w-full">
                    <table className="w-full table-fixed">
                        <thead>
                        <tr className="border-b border-gray-400/30">
                            <th className="p-4 text-left ">Table Name</th>
                            <th className="p-4 text-left ">Documents</th>
                            <th className="p-4 text-left ">Size</th>
                            <th className="p-4 text-left ">Indexes</th>
                            <th className="p-4 text-left ">Last Updated</th>
                            <th className="p-4 text-left ">Actions</th>
                        </tr>
                        </thead>

                        <tbody>
                        <tr className="border-t border-gray-400/20 hover:bg-gray-600/10 pl-8">
                            <td className="p-4 px-2">
                                <div className="flex justify-start items-center gap-3">
                                    <span className="bg-purple-600/30 p-3 rounded-[10px] border border-purple-400/20">
                                        <Database className="w-[18px] h-[18px] text-purple-400"/>
                                    </span>

                                    <div>
                                        <h2 className="text-[16px] font-bold text-white">users</h2>
                                        <p className="text-gray-400 text-[12px]">User accounts</p>
                                    </div>
                                </div>
                            </td>
                            <td className="p-4 font-bold">{userDBData.documents}</td>
                            <td className="p-4 text-[16px] text-gray-400">{userDBData.storageSizeMB} MB</td>
                            <td className="p-4">{userDBData.indexes}</td>
                            <td className="p-4 text-gray-400 text-[14px]">{userDBData.lastUpdated?.updatedAt?timeAgo(userDBData.lastUpdated.updatedAt):"N/A"}</td>
                            <td className="p-4">
                                <span className="bg-gray-400/10 rounded-[10px] hover:bg-gray-400/15 px-4 p-2 text-[12px] font-bold">
                                    Optimize
                                </span>
                            </td>
                        </tr>

                        <tr className="border-t border-gray-400/20 hover:bg-gray-600/10 pl-8">
                            <td className="p-4 px-2">
                                <div className="flex justify-start items-center gap-3">
                                    <span className="bg-blue-600/30 p-3 rounded-[10px] border border-blue-400/20">
                                        <Film className="w-[18px] h-[18px] text-blue-400"/>
                                    </span>

                                    <div>
                                        <h2 className="text-[16px] font-bold text-white">content</h2>
                                        <p className="text-gray-400 text-[12px]">Movies & TV shows</p>
                                    </div>
                                </div>
                            </td>
                            <td className="p-4 font-bold">{contentDBData.documents}</td>
                            <td className="p-4 text-[16px] text-gray-400">{contentDBData.storageSizeMB} MB</td>
                            <td className="p-4">{contentDBData.indexes}</td>
                            <td className="p-4 text-gray-400 text-[14px]">{contentDBData.lastUpdated?.updatedAt?timeAgo(contentDBData.lastUpdated.updatedAt):"N/A"}</td>
                            <td className="p-4">
                                <span className="bg-gray-400/10 rounded-[10px] hover:bg-gray-400/15 px-4 p-2 text-[12px] font-bold">
                                    Optimize
                                </span>
                            </td>
                        </tr>

                        <tr className="border-t border-gray-400/20 hover:bg-gray-600/10 pl-8">
                            <td className="p-4 px-2">
                                <div className="flex justify-start items-center gap-3">
                                    <span className="bg-green-600/30 p-3 rounded-[10px] border border-green-400/20">
                                        <DollarSign className="w-[18px] h-[18px] text-green-400"/>
                                    </span>

                                    <div>
                                        <h2 className="text-[16px] font-bold text-white">subscriptions</h2>
                                        <p className="text-gray-400 text-[12px]">User subscriptions</p>
                                    </div>
                                </div>
                            </td>
                            <td className="p-4 font-bold">{subscriptionsDBData.documents}</td>
                            <td className="p-4 text-[16px] text-gray-400">{subscriptionsDBData.storageSizeMB} MB</td>
                            <td className="p-4">{subscriptionsDBData.indexes}</td>
                            <td className="p-4 text-gray-400 text-[14px]">{subscriptionsDBData.lastUpdated?.updatedAt?timeAgo(subscriptionsDBData.lastUpdated.updatedAt):"N/A"}</td>
                            <td className="p-4">
                                <span className="bg-gray-400/10 rounded-[10px] hover:bg-gray-400/15 px-4 p-2 text-[12px] font-bold">
                                    Optimize
                                </span>
                            </td>
                        </tr>

                        <tr className="border-t border-gray-400/20 hover:bg-gray-600/10 pl-8">
                            <td className="p-4 px-2">
                                <div className="flex justify-start items-center gap-3">
                                    <span className="bg-orange-600/30 p-3 rounded-[10px] border border-orange-400/20">
                                        <Activity className="w-[18px] h-[18px] text-orange-400"/>
                                    </span>

                                    <div>
                                        <h2 className="text-[16px] font-bold text-white">analytics</h2>
                                        <p className="text-gray-400 text-[12px]">User activity logs</p>
                                    </div>
                                </div>
                            </td>
                            <td className="p-4 font-bold">24,567</td>
                            <td className="p-4 text-[16px] text-gray-400">42.3 MB</td>
                            <td className="p-4">5</td>
                            <td className="p-4 text-gray-400 text-[14px]">2 min ago</td>
                            <td className="p-4">
                                <span className="bg-gray-400/10 rounded-[10px] hover:bg-gray-400/15 px-4 p-2 text-[12px] font-bold">
                                    Optimize
                                </span>
                            </td>
                        </tr>

                        </tbody>
                    </table>
                </div>
            </div>

            <div className="flex flex-col items-start justify-start gap-4  w-full h-fit bg-gray-400/10 border border-gray-400/50 p-6 rounded-[20px]">
                <div className="flex flex-col items-start justify-center w-full gap-2">
                    <h2 className="text-white font-[900] leading-tight text-[22px]">
                        Recent Backups
                    </h2>
                    <p className="text-gray-400 text-[16px]">Automated and manual database backups</p>
                </div>

                <div className="flex flex-col items-start justify-center w-full gap-2">
                    <div className="flex justify-between items-center w-full">
                        <div>
                            <span>
                                <CircleCheck/>
                            </span>

                            <div>
                                <h2>Manual Backup</h2>
                                <p>1 day ago • 154.8 GB</p>
                            </div>
                        </div>

                        <div>
                            <span>Success</span>
                            <span>
                                <Download/>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}