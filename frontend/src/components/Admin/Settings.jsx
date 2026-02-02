import { useState } from "react";
import { Save, Settings, Mail, CreditCard, Shield, Key, Bell } from "lucide-react"
import GeneralSettings from "./settings/GeneralSettings.jsx";
import EmailSettings from "./settings/EmailSettings.jsx";
import PaymentSettings from "./settings/PaymentSettings.jsx";
import SecuritySettings from "./settings/SecuritySettings.jsx";
import APISettings from "./settings/APISettings.jsx";
import NotificationSettings from "./settings/NotificationSettings.jsx";

export default function SettingsPage() {

    const [activeTab, setActiveTab] = useState("General");

    const settings = [
        {
            icon: <Settings className="w-5 h-5" />,
            type: "General"
        },
        {
            icon: <Mail className="w-5 h-5"/>,
            type: "Email"
        },
        {
            icon: <CreditCard className="w-5 h-5"/>,
            type: "Payment"
        },
        {
            icon: <Shield className="w-5 h-5"/>,
            type: "Security"
        },
        {
            icon: <Key className="w-5 h-5"/>,
            type: "API keys"
        },
        {
            icon: <Bell className="w-5 h-5"/>,
            type: "Notifications"
        }
    ]

    const renderSettings = () => {
        const settings = {
            "General": <GeneralSettings/>,
            "Email": <EmailSettings/>,
            "Payment": <PaymentSettings/>,
            "Security": <SecuritySettings/>,
            "API keys": <APISettings/>,
            "Notifications":<NotificationSettings/>,
        }

        return settings[activeTab];
    }

    return (
        <div className="flex flex-col justify-start items-start bg-black w-[1230px] h-[660px] fixed top-[80px] left-[300px] overflow-x-hidden overflow-y-auto text-white border border-gray-200 px-10 pb-6 gap-6 scroll-hide">
            <div className="flex items-center justify-between w-full">
                <div className="flex flex-col items-start justify-between p-6">
                    <h2 className="text-white font-[900] leading-tight text-[25px]">
                        Admin Settings
                    </h2>
                    <p className="text-gray-400">
                        Configure platform settings and preferences
                    </p>
                </div>

                <div className="flex items-end justify-start gap-6 h-full pb-4">
                    <button className="flex justify-center items-center gap-2 bg-purple-600 px-4 py-2 rounded-[10px] font-semibold hover:bg-purple-600/80">
                        <Save className="w-4 h-4"/>
                        Save Changes
                    </button>
                </div>
            </div>

            <div className="flex items-center justify-start gap-6 pl-6">
                {settings.map((setting, i) => (
                    <span onClick={() => setActiveTab(setting.type)} key={i} className={`flex items-center gap-2 px-4 py-2 rounded-[10px] text-[14px] cursor-pointer ${setting.type === activeTab ? "bg-purple-600 font-semibold text-white" : "bg-gray-400/20 text-gray-400"}`}>
                        {setting.icon}
                        <p>{setting.type}</p>
                    </span>
                ))}
            </div>

            <div className="flex items-center justify-start gap-6 pl-6 w-full">
                {renderSettings()}
            </div>
        </div>
    )
}