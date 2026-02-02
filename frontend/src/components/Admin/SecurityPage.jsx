import { Activity, Clock3, Database, Download, Shield, CircleCheck, CircleAlert, Eye } from "lucide-react";

export default function SecurityPage({ loginAttempts }) {
    return (
        <div className="flex flex-col justify-start items-start bg-black w-[1230px] h-[660px] fixed top-[80px] left-[300px] overflow-x-hidden overflow-y-auto text-white border border-gray-200 px-10 gap-6 scroll-hide">
            <div className="flex items-center justify-between w-full">
                <div className="flex flex-col items-start justify-between p-6">
                    <h2 className="text-white font-[900] leading-tight text-[25px]">
                        Security & Compliance
                    </h2>
                    <p className="text-gray-400">
                        Monitor security threats and system access
                    </p>
                </div>

                <div className="flex items-center justify-start gap-2">
                    <span className="flex items-center justify-center gap-2 bg-gray-400/10 px-4 py-2 rounded-[10px] hover:bg-gray-400/15">
                        <Download className={"w-[16px] h-[16px]"}/>
                        <p>Export Log</p>
                    </span>
                    <span className={"bg-purple-500 px-4 py-2 rounded-[10px]"}>Run Scan</span>
                </div>
            </div>

            <div className="flex items-start justify-between w-full gap-4">
                <div className="flex flex-col items-start justify-center gap-4 p-6 min-w-[280px] rounded-[20px] bg-green-600/20 text-green-400 border border-green-400/20">
                    <div className="flex items-center justify-between w-full">
                        <Shield width={"30px"} height={"30px"}/>
                        <CircleCheck width={"20px"} height={"20px"}/>
                    </div>

                    <div className="flex flex-col items-start justify-center w-full">
                        <h2 className="text-white font-bold text-[30px]">Secure</h2>
                        <p className="text-gray-400">System Status</p>
                    </div>
                </div>

                <div className="flex flex-col items-start justify-center gap-4 p-6 min-w-[280px] rounded-[20px] bg-red-600/20 text-red-400 border border-red-400/20">
                    <div className="flex items-center justify-between w-full">
                        <CircleAlert width={"30px"} height={"30px"}/>

                        <span className="bg-red-600/30 px-4 py-1 rounded-[20px] text-[14px] font-bold border border-red-400/20">
                            Critical
                        </span>
                    </div>

                    <div className="flex flex-col items-start justify-center w-full">
                        <h2 className="text-white font-bold text-[30px]">3</h2>
                        <p className="text-gray-400">Blocked Threats</p>
                    </div>
                </div>

                <div className="flex flex-col items-start justify-center gap-4 p-6 min-w-[280px] rounded-[20px] bg-blue-600/20 text-blue-400 border border-blue-400/20">
                    <div className="flex items-center justify-between w-full">
                        <Eye width={"30px"} height={"30px"}/>
                        <span className="bg-blue-600/30 px-4 py-1 rounded-[20px] text-[14px] font-bold border border-blue-400/20">
                            Live
                        </span>
                    </div>

                    <div className="flex flex-col items-start justify-center w-full">
                        <h2 className="text-white font-bold text-[30px]">1,847</h2>
                        <p className="text-gray-400">Active Sessions</p>
                    </div>
                </div>

                <div className="flex flex-col items-start justify-center gap-4 p-6 min-w-[280px] rounded-[20px] bg-purple-600/20 text-purple-400 border border-purple-400/20">
                    <div className="flex items-center justify-between w-full">
                        <Activity width={"30px"} height={"30px"}/>
                        <span className="bg-purple-600/30 px-4 py-1 rounded-[20px] text-[14px] font-bold border border-purple-400/20">
                            24h
                        </span>
                    </div>

                    <div className="flex flex-col items-start justify-center w-full">
                        <h2 className="text-white font-bold text-[30px]">{loginAttempts}</h2>
                        <p className="text-gray-400">Login Attempts</p>
                    </div>
                </div>
            </div>
        </div>
    )
}