import { useState } from "react";
import { Bell } from "lucide-react";

export default function NotificationSettings() {

    const [emailNotification, setEmailNotification] = useState(false);
    const [pushNotification, setPushNotification] = useState(false);
    const [marketingEmails, setMarketingEmails] = useState(false);
    const [securityAlerts, setSecurityAlerts] = useState(false);

    const alertTypes = [
        {
            name: "New User Registrations",
            status: "Enabled"
        },
        {
            name: "Payment Failures",
            status: "Enabled"
        },
        {
            name: "Server Downtime",
            status: "Enabled"
        },
        {
            name: "Content Upload",
            status: "Disabled"
        },
        {
            name: "Support Tickets",
            status: "Enabled"
        },
        {
            name: "High CPU Usage",
            status: "Enabled"
        }
    ]

    return (
        <div className="flex flex-col w-full gap-4">
            <div className="flex items-center justify-start gap-4 w-full mt-4">
                <div className="flex flex-col items-start justify-start bg-gray-400/15 border border-gray-400/50 p-6 rounded-[20px]  w-[50%] h-fit min-h-[500px] gap-8">
                    <div className="flex items-center justify-start w-full gap-2">
                        <Bell className="text-blue-400"/>
                        <h2 className="text-white font-[900] leading-tight text-[22px]">Notification Preferences</h2>
                    </div>

                    <div className="flex flex-col justify-center items-start w-full gap-4">
                        <div className="flex justify-between items-center w-full bg-gray-400/10 p-4 rounded-[10px] mb-2">
                            <div className="flex flex-col items-start justify-center">
                                <h2 className="text-[15px] text-white font-bold">Email Notifications</h2>
                                <p className="text-[12px] text-gray-400">Receive admin alerts via email</p>
                            </div>

                            <div className={`${emailNotification ? "bg-purple-600" : "bg-gray-400/20"} flex flex-col items-start justify-center w-[60px] h-7 relative rounded-[2rem] transition-all duration-250`}>
                                <div onClick={() => setEmailNotification(!emailNotification)} className={`w-[22px] h-[22px] rounded-[50%] bg-white absolute top-[4px] transition-all duration-250 ${emailNotification ? "left-[34px]" : "left-[4px]"}`}></div>
                            </div>
                        </div>

                        <div className="flex justify-between items-center w-full bg-gray-400/10 p-4 rounded-[10px] mb-2">
                            <div className="flex flex-col items-start justify-center">
                                <h2 className="text-[15px] text-white font-bold">Push Notifications</h2>
                                <p className="text-[12px] text-gray-400">Browser push notifications</p>
                            </div>

                            <div className={`${pushNotification ? "bg-purple-600" : "bg-gray-400/20"} flex flex-col items-start justify-center w-[60px] h-7 relative rounded-[2rem] transition-all duration-250`}>
                                <div onClick={() => setPushNotification(!pushNotification)} className={`w-[22px] h-[22px] rounded-[50%] bg-white absolute top-[4px] transition-all duration-250 ${pushNotification ? "left-[34px]" : "left-[4px]"}`}></div>
                            </div>
                        </div>

                        <div className="flex justify-between items-center w-full bg-gray-400/10 p-4 rounded-[10px] mb-2">
                            <div className="flex flex-col items-start justify-center">
                                <h2 className="text-[15px] text-white font-bold">Marketing Emails</h2>
                                <p className="text-[12px] text-gray-400">Product updates and features</p>
                            </div>

                            <div className={`${marketingEmails ? "bg-purple-600" : "bg-gray-400/20"} flex flex-col items-start justify-center w-[60px] h-7 relative rounded-[2rem] transition-all duration-250`}>
                                <div onClick={() => setMarketingEmails(!marketingEmails)} className={`w-[22px] h-[22px] rounded-[50%] bg-white absolute top-[4px] transition-all duration-250 ${marketingEmails ? "left-[34px]" : "left-[4px]"}`}></div>
                            </div>
                        </div>

                        <div className="flex justify-between items-center w-full bg-gray-400/10 p-4 rounded-[10px] mb-2">
                            <div className="flex flex-col items-start justify-center">
                                <h2 className="text-[15px] text-white font-bold">Security Alerts</h2>
                                <p className="text-[12px] text-gray-400">Critical security notifications</p>
                            </div>

                            <div className={`${securityAlerts ? "bg-purple-600" : "bg-gray-400/20"} flex flex-col items-start justify-center w-[60px] h-7 relative rounded-[2rem] transition-all duration-250`}>
                                <div onClick={() => setSecurityAlerts(!securityAlerts)} className={`w-[22px] h-[22px] rounded-[50%] bg-white absolute top-[4px] transition-all duration-250 ${securityAlerts ? "left-[34px]" : "left-[4px]"}`}></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col items-start justify-start bg-gray-400/15 border border-gray-400/50 p-6 rounded-[20px]  w-[50%] h-fit min-h-[500px] gap-6">
                    <div className="flex items-center justify-start w-full gap-2">
                        <h2 className="text-white font-[900] leading-tight text-[22px]">Alert Types</h2>
                    </div>

                    <div className="flex flex-col justify-center items-start w-full gap-3">
                        {alertTypes.map((type, index) => (
                            <div key={index} className="flex justify-between items-center w-full gap-2 bg-gray-400/10 p-4 rounded-[10px] ">
                                <h2>{type.name}</h2>
                                <span className={` px-2 py-1 rounded-[5px] font-[800] text-[12px] ${type.status === "Enabled" ? "bg-green-500/20 text-green-500" : "bg-gray-500/20 text-gray-500"}`}>{type.status}</span>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </div>
    )
}