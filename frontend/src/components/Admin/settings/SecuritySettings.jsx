import { useState } from "react";
import { Shield, Lock, CircleAlert } from "lucide-react";

export default function SecuritySettings() {

    const [isFA, setIsFA] = useState(false);

    const logs = [
        {
            name: "Failed Login Attempt",
            user: "admin@example.com • 5 min ago"
        },
        {
            name: "Password Changed",
            user: "alex.rivera@email.com • 1 hour ago"
        },
        {
            name: "API Key Generated",
            user: "System • 2 hours ago"
        },
        {
            name: "Multiple Failed Logins",
            user: "unknown@user.com • 3 hours ago"
        },
        {
            name: "Admin Access Granted",
            user: "sarah.chen@email.com • 5 hours ago"
        }
    ]

    return (
        <div className="flex flex-col w-full gap-4">
            <div className="flex items-center justify-start gap-4 w-full mt-4">
                <div className="flex flex-col items-start justify-start bg-gray-400/15 border border-gray-400/50 p-6 rounded-[20px]  w-[50%] h-[500px] gap-4">
                    <div className="flex items-center justify-start w-full gap-2 mb-2">
                        <Shield className="text-red-400"/>
                        <h2 className="text-white font-[900] leading-tight text-[22px]">Authentication & Access</h2>
                    </div>

                    <div className="flex justify-between items-center w-full bg-gray-400/10 p-4 rounded-[10px] mb-2">
                        <div className="flex flex-col items-start justify-center">
                            <h2 className="text-[15px] text-white font-bold">Two-Factor Authentication</h2>
                            <p className="text-[12px] text-gray-400">Require 2FA for admin accounts</p>
                        </div>

                        <div className={`${isFA ? "bg-purple-600" : "bg-gray-400/20"} flex flex-col items-start justify-center w-[60px] h-7 relative rounded-[2rem] transition-all duration-250`}>
                            <div onClick={() => setIsFA(!isFA)} className={`w-[22px] h-[22px] rounded-[50%] bg-white absolute top-[4px] transition-all duration-250 ${isFA ? "left-[34px]" : "left-[4px]"}`}></div>
                        </div>
                    </div>

                    <div className="flex flex-col justify-center items-start w-full gap-4">
                        <div className="flex flex-col justify-center items-start w-full gap-2">
                            <label htmlFor="timeout">Session Timeout (minutes)</label>
                            <input type={"text"} id="timeout" value={30} className="bg-gray-600/10 w-full outline-0 px-4 py-3 rounded-[10px] border border-gray-400/20 text-white text-[14px] focus:border-purple-500"/>
                        </div>

                        <div className="flex flex-col justify-center items-start w-full gap-2">
                            <label htmlFor="length">Password Min Length</label>
                            <input type={"text"} id="length" value={8} className="bg-gray-600/10 w-full outline-0 px-4 py-3 rounded-[10px] border border-gray-400/20 text-white text-[14px] focus:border-purple-500"/>
                        </div>

                        <div className="flex flex-col justify-center items-start w-full gap-2">
                            <label htmlFor="attempts">Max Login Attempts</label>
                            <input type={"text"} id="attempts" value={5} className="bg-gray-600/10 w-full outline-0 px-4 py-3 rounded-[10px] border border-gray-400/20 text-white text-[14px] focus:border-purple-500"/>
                        </div>
                    </div>

                </div>

                <div className="flex flex-col items-start justify-start bg-gray-400/15 border border-gray-400/50 p-6 rounded-[20px]  w-[50%] h-[500px] gap-4">
                    <div className="flex items-center justify-start w-full gap-2">
                        <Lock className="text-yellow-400"/>
                        <h2 className="text-white font-[900] leading-tight text-[22px]">Security Logs</h2>
                    </div>

                    <div className="flex flex-col justify-center items-start w-full gap-3">
                        {logs.map((log, index) => (
                            <div key={index} className="flex justify-start items-center w-full gap-4 bg-gray-400/10 p-4 rounded-[10px] hover:bg-gray-400/15">
                                <span><CircleAlert/></span>

                                <div>
                                    <h2 className="font-bold text-white text-[14px]">{log.name}</h2>
                                    <p className="text-gray-400 text-[12px]">{log.user}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </div>
    )
}