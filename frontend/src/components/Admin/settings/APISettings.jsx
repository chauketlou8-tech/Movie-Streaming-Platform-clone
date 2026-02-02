import {CircleAlert, Key} from "lucide-react";

export default function APISettings() {

    const apiKeys = [
        {
            name: "Stripe API Key",
            key: "sk_live_••••••••••••••••••••3456",
            lastUsed: "Last used: 2 min ago",
            status: "Active",
        },
        {
            name: "TMDB API Key",
            key: "eyJhbG••••••••••••••••••Xyz",
            lastUsed: "Last used: 5 min ago",
            status: "Active",
        },
        {
            name: "SendGrid API Key",
            key: "SG.••••••••••••••••••••abcd",
            lastUsed: "Last used: 1 hour ago",
            status: "Active",
        },
        {
            name: "AWS S3 Access Key",
            key: "AKIA••••••••••••••••••7890",
            lastUsed: "Last used: 3 hours ago",
            status: "Active",
        },
        {
            name: "Google OAuth Client",
            key: "1234••••••••••••••••••xyz",
            lastUsed: "Last used: 12 min ago",
            status: "Active",
        }
    ]

    return (
        <div className="flex flex-col w-full gap-4">
            <div className="flex flex-col items-start justify-start gap-4  w-full bg-gray-400/10 border border-gray-400/50 p-6 rounded-[20px]">
                <div className="flex items-center justify-start w-full gap-2">
                    <Key className="text-blue-400"/>
                    <h2 className="text-white font-[900] leading-tight text-[22px]">API Keys & Integrations</h2>
                </div>

                <div className="flex flex-col justify-center items-start w-full gap-2">
                    {apiKeys.map((key, i) => (
                        <div key={i} className="flex justify-between items-center w-full bg-gray-400/10 p-4 rounded-[10px] hover:bg-gray-400/15">
                            <div className="flex flex-col items-start justify-center gap-2">
                                <h2 className="font-semibold text-[16px] text-white">{key.name}</h2>
                                <span>
                                    <p className="text-[12px] text-gray-400">{key.key}</p>
                                    <p className="text-[12px] text-gray-400">{key.lastUsed}</p>
                                </span>
                            </div>

                            <div className="flex justify-end items-center gap-2">
                                <span className="bg-green-500/20 px-2 py-1 rounded-[5px] text-green-500 font-[800] text-[12px]">{key.status}</span>
                                <span className="bg-gray-500/20 px-2 py-1 rounded-[5px] text-gray-400 font-[800] text-[12px]">Edit</span>
                                <span className="bg-red-500/20 px-2 py-1 rounded-[5px] text-red-500 font-[800] text-[12px]">Revoke</span>
                            </div>
                        </div>
                    ))}

                    <button className="flex items-center justify-center gap-2 bg-purple-600 p-3 rounded-[10px] hover:bg-purple-600/90 mt-4">
                        <Key className="w-[18px] h-[18px]"/>
                        Generate New API Key
                    </button>
                </div>
            </div>

            <div className="flex justify-start items-start w-full gap-4 bg-red-400/10 p-4 mt-2 rounded-[10px] border border-red-600/20">
                <CircleAlert className="text-red-400"/>
                <div className="flex flex-col items-start justify-center">
                    <h2 className="font-semibold text-[16px] text-red-400">Security Warning</h2>
                    <p className="text-[12px] text-gray-400">Never share your API keys publicly. Rotate keys regularly and revoke unused keys immediately.</p>
                </div>
            </div>
        </div>
    )
}