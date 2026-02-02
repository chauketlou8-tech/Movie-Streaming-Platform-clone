import { Mail } from "lucide-react";

export default function EmailSettings() {

    const emailTemplates = [
        {
            name: "Welcome Email",
            sent: "123 sent today",
            status: "Active"
        },
        {
            name: "Password Reset",
            sent: "45 sent today",
            status: "Active"
        },
        {
            name: "Subscription Confirmation",
            sent: "67 sent today",
            status: "Active"
        },
        {
            name: "Payment Receipt",
            sent: "89 sent today",
            status: "Active"
        },
        {
            name: "Content Recommendation",
            sent: "234 sent today",
            status: "Active"
        }
    ]

    return (
        <div className="flex flex-col w-full gap-4">
            <div className="flex items-center justify-start gap-4 w-full mt-4">
                <div className="flex flex-col items-start justify-start bg-gray-400/15 border border-gray-400/50 p-6 rounded-[20px]  w-[50%] h-fit min-h-[500px] gap-2">
                    <div className="flex items-center justify-start w-full gap-2">
                        <Mail className="text-blue-400"/>
                        <h2 className="text-white font-[900] leading-tight text-[22px]">Email Configuration</h2>
                    </div>

                    <div className="flex flex-col justify-center items-start w-full gap-2">
                        <label htmlFor="provider">Email Provider</label>
                        <select name="provider" id="provider" className="bg-gray-600/10 w-full outline-0 px-4 py-3 rounded-[10px] border border-gray-400/20 text-white text-[14px] focus:border-purple-500">
                            <option value="SendGrid">SendGrid</option>
                            <option value="Amazon SES">Amazon SES</option>
                            <option value="MailGun">MailGun</option>
                            <option value="Custom SMTP">Custom SMTP</option>
                        </select>
                    </div>

                    <div className="flex justify-between items-center w-full gap-2">
                        <div className="flex flex-col justify-center items-start w-full gap-2">
                            <label htmlFor="host">SMTP Host</label>
                            <input type={"text"} value={"smtp.sendgrid.net"} className="bg-gray-600/10 w-full outline-0 px-4 py-3 rounded-[10px] border border-gray-400/20 text-white text-[14px] focus:border-purple-500"/>
                        </div>

                        <div className="flex flex-col justify-center items-start w-full gap-2">
                            <label htmlFor="port">SMTP Port</label>
                            <input type={"text"} value={"587"} className="bg-gray-600/10 w-full outline-0 px-4 py-3 rounded-[10px] border border-gray-400/20 text-white text-[14px] focus:border-purple-500"/>
                        </div>
                    </div>

                    <div className="flex flex-col justify-center items-start w-full gap-2">
                        <label htmlFor="name">From Name</label>
                        <input type={"text"} value={"CineSense"} className="bg-gray-600/10 w-full outline-0 px-4 py-3 rounded-[10px] border border-gray-400/20 text-white text-[14px] focus:border-purple-500"/>
                    </div>

                    <div className="flex flex-col justify-center items-start w-full gap-2">
                        <label htmlFor="email">From Email Address</label>
                        <input type={"email"} value={"noreply@cinesense.co.za"} className="bg-gray-600/10 w-full outline-0 px-4 py-3 rounded-[10px] border border-gray-400/20 text-white text-[14px] focus:border-purple-500"/>
                    </div>

                    <button className="bg-blue-600 flex items-center justify-center w-full mt-2 p-2 rounded-[10px] hover:bg-blue-600/80">
                        Test Email Configuration
                    </button>
                </div>

                <div className="flex flex-col items-start justify-start bg-gray-400/15 border border-gray-400/50 p-6 rounded-[20px]  w-[50%] h-fit min-h-[500px] gap-6">
                    <div className="flex items-center justify-start w-full gap-2">
                        <h2 className="text-white font-[900] leading-tight text-[22px]">Email Templates</h2>
                    </div>

                    <div className="flex flex-col justify-center items-start w-full gap-2">
                        {emailTemplates.map((template, index) => (
                            <div key={index} className="flex justify-between items-center w-full bg-gray-400/10 p-4 rounded-[10px] hover:bg-gray-400/15">
                                <div>
                                    <h2 className="font-bold text-white text-[14px]">{template.name}</h2>
                                    <p className="text-gray-400 text-[12px]">{template.sent}</p>
                                </div>

                                <div className="flex justify-end items-center gap-2">
                                    <button className="bg-green-500/20 px-2 py-1 rounded-[5px] text-green-500 font-[800] text-[12px]">{template.status}</button>
                                    <button className="bg-gray-500/20 px-2 py-1 rounded-[5px] text-gray-400 font-[800] text-[12px]">Edit</button>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </div>
    )
}