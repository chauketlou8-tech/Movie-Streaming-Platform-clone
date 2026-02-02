import {CircleAlert, CreditCard} from "lucide-react";

export default function PaymentSettings() {

    const plans = [
        {
            name: "Basic",
            quality: "720p, 1 device",
            price: 99
        },
        {
            name: "Standard",
            quality: "1080p, 2 devices",
            price: 149
        },
        {
            name: "Premium",
            quality: "4k, 4 devices",
            price: 199
        }
    ];

    return (
        <div className="flex flex-col w-full gap-4">
            <div className="flex items-center justify-start gap-4 w-full mt-4">
                <div className="flex flex-col items-start justify-start bg-gray-400/15 border border-gray-400/50 p-6 rounded-[20px]  w-[50%] h-[450px] gap-3">
                    <div className="flex items-center justify-start w-full gap-2">
                        <CreditCard className="text-green-400"/>
                        <h2 className="text-white font-[900] leading-tight text-[22px]">Payment Gateway</h2>
                    </div>

                    <div className="flex flex-col justify-center items-start w-full gap-2">
                        <label htmlFor="provider">Payment Provider</label>
                        <select name="provider" id="provider" className="bg-gray-600/10 w-full outline-0 px-4 py-3 rounded-[10px] border border-gray-400/20 text-white text-[14px] focus:border-purple-500">
                            <option value="Stripe">Stripe</option>
                            <option value="Paypal">Paypal</option>
                            <option value="PayFast">PayFast (SA)</option>
                            <option value="Paystack">Paystack (Africa)</option>
                        </select>
                    </div>

                    <div className="flex justify-between items-center w-full gap-2">
                        <div className="flex flex-col justify-center items-start w-full gap-2">
                            <label htmlFor="currency">Currency</label>
                            <select name="currency" id="currency" className="bg-gray-600/10 w-full outline-0 px-4 py-3 rounded-[10px] border border-gray-400/20 text-white text-[14px] focus:border-purple-500">
                                <option value="ZAR">ZAR</option>
                                <option value="USD">USD</option>
                                <option value="EUR">EUR</option>
                                <option value="GBP">GBP</option>
                            </select>
                        </div>

                        <div className="flex flex-col justify-center items-start w-full gap-2">
                            <label htmlFor="tax rate">Tax Rate (%)</label>
                            <input type={"text"} value={15} className="bg-gray-600/10 w-full outline-0 px-4 py-3 rounded-[10px] border border-gray-400/20 text-white text-[14px] focus:border-purple-500"/>
                        </div>
                    </div>

                    <div className="flex flex-col justify-center items-start w-full gap-2">
                        <label htmlFor="free trial period">Free Trial Period (Days)</label>
                        <input type={"text"} value={14} className="bg-gray-600/10 w-full outline-0 px-4 py-3 rounded-[10px] border border-gray-400/20 text-white text-[14px] focus:border-purple-500"/>
                    </div>

                    <div className="flex justify-start items-start w-full gap-4 bg-yellow-400/10 p-4 mt-2 rounded-[10px] border border-yellow-600/20">
                        <CircleAlert className="text-yellow-400"/>
                        <div className="flex flex-col items-start justify-center gap-2">
                            <h2 className="font-semibold text-[16px] text-yellow-400">API Keys Required</h2>
                            <p className="text-[12px] text-gray-400">Configure payment gateway API keys in the API Keys tab</p>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col items-start justify-start bg-gray-400/15 border border-gray-400/50 p-6 rounded-[20px]  w-[50%] h-[450px] gap-6">
                    <div className="flex items-center justify-start w-full gap-2">
                        <h2 className="text-white font-[900] leading-tight text-[22px]">Email Templates</h2>
                    </div>

                    <div className="flex flex-col justify-center items-start w-full gap-4">
                        {plans.map((plan, index) => (
                            <div key={index} className="flex justify-between items-center w-full bg-gray-400/10 p-4 rounded-[10px] hover:bg-gray-400/15">
                                <div className="flex flex-col items-start justify-center gap-2">
                                    <div>
                                        <h2 className="font-bold text-white text-[14px]">{plan.name} plan</h2>
                                        <p className="text-gray-400 text-[14px]">{plan.quality}</p>
                                    </div>

                                    <span className="bg-green-500/20 px-2 py-1 rounded-[5px] text-green-500 font-[800] text-[12px]">Active</span>
                                </div>

                                <div className="flex flex-col items-center justify-center gap-2">
                                    <span className="font-bold text-purple-400 text-[20px]">R{plan.price}</span>
                                    <span className="bg-gray-500/20 px-2 py-1 rounded-[5px] text-white text-[12px]">Edit pricing</span>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </div>
    )
}