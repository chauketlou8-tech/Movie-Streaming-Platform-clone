import { useState } from "react";
import { Globe, Zap, CircleAlert, Database } from "lucide-react";

export default function GeneralSettings() {

    const [isMaintenanceMode, setIsMaintenanceMode] = useState(false);
    const [isUserRegistration, setIsUserRegistration] = useState(false);

    return (
        <div className="flex flex-col w-full gap-4">
            <div className="flex items-center justify-start gap-4 w-full mt-4">
                <div className="flex flex-col items-start justify-start bg-gray-400/15 border border-gray-400/50 p-6 rounded-[20px]  w-[50%] h-[430px] gap-4">
                    <div className="flex items-center justify-start w-full gap-2">
                        <Globe className="text-purple-400"/>
                        <h2 className="text-white font-[900] leading-tight text-[22px]">Platform Information</h2>
                    </div>

                    <div className="flex flex-col justify-center items-start w-full gap-2">
                        <label htmlFor="name">Platform Name</label>
                        <input type={"text"} id="name" value={"CineSense"} className="bg-gray-600/10 w-full outline-0 px-4 py-3 rounded-[10px] border border-gray-400/20 text-white text-[14px] focus:border-purple-500"/>
                    </div>

                    <div className="flex flex-col justify-center items-start w-full gap-2">
                        <label htmlFor="description">Description</label>
                        <textarea name="description" id="" cols="30" rows="4" value={"AI-Powered Streaming Platform for South Africa"} className="bg-gray-600/10 w-full outline-0 px-4 py-2 rounded-[10px] border border-gray-400/20 text-white text-[14px] focus:border-purple-500"></textarea>
                    </div>

                    <div className="flex flex-col justify-center items-start w-full gap-2">
                        <label htmlFor="email">Support Email</label>
                        <input type={"email"} value={"support@cinesense.ac.za"} className="bg-gray-600/10 w-full outline-0 px-4 py-3 rounded-[10px] border border-gray-400/20 text-white text-[14px] focus:border-purple-500"/>
                    </div>
                </div>

                <div className="flex flex-col items-start justify-start bg-gray-400/15 border border-gray-400/50 p-6 rounded-[20px]  w-[50%] h-[430px] gap-6">
                    <div className="flex items-center justify-start w-full gap-2">
                        <Zap className="text-yellow-400"/>
                        <h2 className="text-white font-[900] leading-tight text-[22px]">Platform Features</h2>
                    </div>

                    <div className="flex justify-between items-center w-full bg-gray-400/10 p-4 rounded-[10px]">
                        <div className="flex flex-col items-start justify-center">
                            <h2 className="text-[15px] text-white font-bold">Maintenance Mode</h2>
                            <p className="text-[12px] text-gray-400">Disable user access for maintenance</p>
                        </div>
                        <div className={`${isUserRegistration ? "bg-purple-600" : "bg-gray-400/20"} flex flex-col items-start justify-center w-[60px] h-7 relative rounded-[2rem]`}>
                            <div onClick={() => setIsUserRegistration(!isUserRegistration)} className={`w-[22px] h-[22px] rounded-[50%] bg-white absolute top-[4px] transition-all duration-250 ${isUserRegistration ? "left-[34px]" : "left-[4px]"}`}></div>
                        </div>
                    </div>

                    <div className="flex justify-between items-center w-full bg-gray-400/10 p-4 rounded-[10px]">
                        <div className="flex flex-col items-start justify-center">
                            <h2 className="text-[15px] text-white font-bold">User Registration</h2>
                            <p className="text-[12px] text-gray-400">Allow new users to sign up</p>
                        </div>
                        <div className={`${isMaintenanceMode ? "bg-purple-600" : "bg-gray-400/20"} flex flex-col items-start justify-center w-[60px] h-7 relative rounded-[2rem]`}>
                            <div onClick={() => setIsMaintenanceMode(!isMaintenanceMode)} className={`w-[22px] h-[22px] rounded-[50%] bg-white absolute top-[3px] transition-all duration-250 ${isMaintenanceMode ? "left-[34px]" : "left-[4px]"}`}></div>
                        </div>
                    </div>

                    <div className="flex justify-start items-start w-full gap-4 bg-blue-400/10 p-4 rounded-[10px] border border-blue-600/20">
                        <CircleAlert className="text-blue-400"/>
                        <div className="flex flex-col items-start justify-center gap-2">
                            <h2 className="font-semibold text-[16px] text-blue-400">System Information</h2>
                            <span>
                                <p className="text-[12px] text-gray-400">Version: 2.1.0</p>
                                <p className="text-[12px] text-gray-400">Last Updated: Jan 10, 2025</p>
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex flex-col items-start justify-start gap-4  w-full bg-gray-400/15 border border-gray-400/50 p-6 rounded-[20px]">
                <div className="flex items-center justify-start w-full gap-2">
                    <Database className="text-green-400"/>
                    <h2 className="text-white font-[800] leading-tight text-[22px]">Database & Backup</h2>
                </div>

                <div className='flex items-center justify-between w-full'>
                    <div className="flex flex-col justify-center items-start w-[32%] bg-gray-400/10 p-4 rounded-[10px]">
                        <p className='text-gray-400 text-[16px]'>Last Backup</p>
                        <h2 className='text-white text-[22px] font-bold'>2 hours ago</h2>
                    </div>

                    <div className="flex flex-col justify-center items-start w-[32%] bg-gray-400/10 p-4 rounded-[10px]">
                        <p className='text-gray-400 text-[16px]'>Database Size</p>
                        <h2 className='text-white text-[22px] font-bold'>2.4 GB</h2>
                    </div>

                    <div className="flex flex-col justify-center items-start w-[32%] bg-gray-400/10 p-4 rounded-[10px]">
                        <p className='text-gray-400 text-[16px]'>Total Records</p>
                        <h2 className='text-white text-[22px] font-bold'>21,790</h2>
                    </div>
                </div>

                <button className='flex justify-center items-center gap-2 bg-green-500 p-3 rounded-[10px] font-semibold hover:bg-green-500/80'>
                    <Database className="w-[18px] h-[18px]"/>
                    <p>Create Backup Now</p>
                </button>
            </div>
        </div>
    )
}