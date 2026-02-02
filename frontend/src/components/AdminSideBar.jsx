import { ChevronDown, ChartColumn, Users, Film, TrendingUp, DollarSign, MessageSquare, Settings, Database, Shield } from "lucide-react";

export default function AdminSidebar({ name, email, activeTab, setActiveTab, formatName }) {

    //creating these function because this is really boring and I want to feel like im doing something important
    const getNameChar = () => {
        const firstName = name.split(' ')[0];
        return firstName.charAt(0).toUpperCase();
    }

    return (
        <div className="flex flex-col justify-center items-center bg-black w-fit min-w-[300px] h-full sticky left-0 top-0 border-l border-l-gray-200">
            <div className="flex flex-col justify-center items-start fixed top-0 left-0 p-6 px-[30px] gap-2 bg-black border-b border-t border-t-gray-200 border-b-gray-200 min-w-[300px] h-[120px]">
                <span className="text-purple-500 font-bold text-[30px]">CINESENSE</span>
                <h2 className="text-gray-400 font-bold text-[14px] opacity-[0.6]">ADMIN PANEL</h2>
            </div>

            <div className="flex flex-col justify-start items-start text-gray-400 w-full px-[30px] overflow-x-hidden overflow-y-auto h-[450px] gap-2 scroll-hide">
                <div className="flex flex-col justify-center items-start text-gray-400 w-full gap-3">
                    <span onClick={() => {setActiveTab("overview")}} className={`flex items-center gap-4 px-[18px] py-[16px] rounded-[1rem] w-full ${activeTab === "overview" ? "bg-purple-600/20 text-purple-400 border border-purple-400/20" : "bg-black hover:bg-gray-500/10"}`}>
                        <ChartColumn/>
                        <p className="font-bold text-[16px]">Overview</p>
                    </span>

                    <span onClick={() => {setActiveTab("users")}} className={`flex items-center gap-4 px-[18px] py-[16px] rounded-[1rem] w-full ${activeTab === "users" ? "bg-purple-600/20 text-purple-400 border border-purple-400/20" : "bg-black hover:bg-gray-500/10"}`}>
                        <Users/>
                        <p className="font-bold text-[16px]">Users</p>
                    </span>

                    <span onClick={() => {setActiveTab("content")}} className={`flex items-center gap-4 px-[18px] py-[16px] rounded-[1rem] w-full ${activeTab === "content" ? "bg-purple-600/20 text-purple-400 border border-purple-400/20" : "bg-black hover:bg-gray-500/10"}`}>
                        <Film/>
                        <p className="font-bold text-[16px]">Content</p>
                    </span>

                    <span onClick={() => {setActiveTab("analytics")}} className={`flex items-center gap-4 px-[18px] py-[16px] rounded-[1rem] w-full ${activeTab === "analytics" ? "bg-purple-600/20 text-purple-400 border border-purple-400/20" : "bg-black hover:bg-gray-500/10"}`}>
                        <TrendingUp/>
                        <p className="font-bold text-[16px]">Analytics</p>
                    </span>

                    <span onClick={() => {setActiveTab("subscriptions")}} className={`flex items-center gap-4 px-[18px] py-[16px] rounded-[1rem] w-full ${activeTab === "subscriptions" ? "bg-purple-600/20 text-purple-400 border border-purple-400/20" : "bg-black hover:bg-gray-500/10"}`}>
                        <DollarSign/>
                        <p className="font-bold text-[16px]">Subscriptions</p>
                    </span>

                    <span onClick={() => {setActiveTab("support")}} className={`flex items-center gap-4 px-[18px] py-[16px] rounded-[1rem] w-full ${activeTab === "support" ? "bg-purple-600/20 text-purple-400 border border-purple-400/20" : "bg-black hover:bg-gray-500/10"}`}>
                        <MessageSquare/>
                        <p className="font-bold text-[16px]">Support</p>
                    </span>
                </div>

                <div className="flex flex-col justify-center items-start text-gray-400 w-full gap-3">
                    <h2 className="text-gray-400 font-bold text-[15px] opacity-[0.6] px-[18px] pt-[18px]">SYSTEM</h2>
                    <div className="flex flex-col justify-center items-start text-gray-400 w-full gap-3">
                        <span onClick={() => {setActiveTab("settings")}} className={`flex items-center gap-4 px-[18px] py-[16px] rounded-[1rem] w-full ${activeTab === "settings" ? "bg-purple-600/20 text-purple-400 border border-purple-400/20" : "bg-black hover:bg-gray-500/10"}`}>
                            <Settings/>
                            <p className="font-bold text-[16px]">Settings</p>
                        </span>

                        <span onClick={() => {setActiveTab("database")}} className={`flex items-center gap-4 px-[18px] py-[16px] rounded-[1rem] w-full ${activeTab === "database" ? "bg-purple-600/20 text-purple-400 border border-purple-400/20" : "bg-black hover:bg-gray-500/10"}`}>
                            <Database/>
                            <p className="font-bold text-[16px]">Database</p>
                        </span>

                        <span onClick={() => {setActiveTab("security")}} className={`flex items-center gap-4 px-[18px] py-[16px] rounded-[1rem] w-full ${activeTab === "security" ? "bg-purple-600/20 text-purple-400 border border-purple-400/20" : "bg-black hover:bg-gray-500/10"}`}>
                            <Shield/>
                            <p className="font-bold text-[16px]">Security</p>
                        </span>
                    </div>
                </div>
            </div>

            <div className="fixed bottom-0 left-0 p-6 border-t border-t-gray-200 border-b-gray-200 min-w-[300px] h-[130px]">
                <div className="flex justify-between items-center p-[20px] rounded-[1rem] border border-gray-200 bg-black hover:bg-gray-500/10 cursor-pointer">
                    <span className="text-white bg-linear-to-t from-blue-600 to-blue-300 p-2 rounded-2xl">
                        <p className="font-semibold text-[20px]">{getNameChar()}</p>
                    </span>

                    <div className="">
                        <h3 className="text-white font-bold text-[16px]">{formatName()}</h3>
                        <p className="text-gray-400 text-[12px]">{email}</p>
                    </div>

                    <ChevronDown color={"#fff"} cursor={"pointer"} width={"14px"} height={"14px"} />
                </div>
            </div>
        </div>
    )
}