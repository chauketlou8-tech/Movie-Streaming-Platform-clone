import { useEffect, useState } from "react";
import {
    DollarSign,
    TrendingUp,
    TrendingDown,
    Users,
    CreditCard,
    Calendar,
    ArrowUpCircle,
    ArrowDownCircle,
    Award,
    Zap,
    CheckCircle,
} from "lucide-react";
import SubscriptionTrends from "./Charts/SubscriptionTrends.jsx";
import getSubscriptionsData from "../../admin/getSubscriptionsData.js";
import populateRevenueGrowth from "../../../populateRevenueGrowth.js"
import populateSubscriptionData from "../../../populateSubscriptionsData.js";

export default function Subscriptions ({ users }) {

    const [activePeriod, setActivePeriod] = useState(0);
    const [numActiveUsers, setNumActiveUsers] = useState(0);
    const [subscriptions, setSubscriptions] = useState([]);
    const [revenue, setRevenue] = useState(0);

    const [basicData, setBasicData] = useState([]);
    const [standardData, setStandardData] = useState([]);
    const [premiumData, setPremiumData] = useState([]);

    const periods = ["7 Days", "30 Days", "90 Days", "1 Year"];
    const colors = ["bg-blue-600/10", "bg-purple-600/10", "bg-green-600/10"];
    const progressColors = ["bg-blue-600", "bg-purple-600", "bg-green-600"];
    const plans = [
        { name: "Basic", quality: "720p, 1 device", price: 99 },
        { name: "Standard", quality: "1080p, 2 devices", price: 149 },
        { name: "Premium", quality: "4k, 4 devices", price: 199 },
    ];
    const activities = [
        { user: "Sarah Chen", activity: "Upgraded from Standard to Premium", icon: <ArrowUpCircle />, price: 50, time: "2 hours ago" },
        { user: "Marcus Johnson", activity: "New Subscription Basic", icon: <Zap />, price: 99, time: "3 hours ago" },
        { user: "Emma Wilson", activity: "Renewed from Premium to Premium", icon: <CheckCircle />, price: 199, time: "5 hours ago" },
        { user: "David Kim", activity: "Downgraded from Premium to Standard", icon: <ArrowDownCircle />, price: -50, time: "1 day ago" },
        { user: "Lisa Anderson", activity: "Upgraded from Basic to Standard", icon: <ArrowUpCircle />, price: 50, time: "1 day ago" },
        { user: "Alex Rivera", activity: "Renewed from Premium to Premium", icon: <CheckCircle />, price: 199, time: "2 days ago" },
    ];

    useEffect(() => {
        const activeUsers = users.filter((user) => user.status === "Active");
        setNumActiveUsers(activeUsers.length);
    }, [users]);

    useEffect(() => {
        const fetchSubscriptions = async () => {
            try {
                const { subscriptionsData } = await getSubscriptionsData();
                setSubscriptions(subscriptionsData || []);
            } catch (err) {
                console.error("Failed to fetch subscriptions:", err);
                setSubscriptions([]);
            }
        };

        void fetchSubscriptions();
    }, []);

    useEffect(() => {
        if (subscriptions.length === 0) return;

        const totalRevenue = subscriptions.reduce((acc, sub) => acc + sub.price, 0);
        setRevenue(totalRevenue);
    }, [subscriptions]);

    useEffect(() => {
        if (subscriptions.length === 0) return;

        setBasicData(subscriptions.filter((s) => s.name === "Basic"));
        setStandardData(subscriptions.filter((s) => s.name === "Standard"));
        setPremiumData(subscriptions.filter((s) => s.name === "Premium"));
    }, [subscriptions]);

    useEffect(() => {
        if (revenue <= 0) return;

        const updateRevenueGrowthData = async () => {
            try {
                await populateRevenueGrowth(revenue);
            } catch (err) {
                console.error("Revenue growth update failed:", err);
            }
        };

        const updateSubscriptionsData = async () => {
            try {
                await populateSubscriptionData(subscriptions);
            }
            catch (err) {
                console.error("Subscriptions update failed:", err);
            }
        }

        const checkMonthChange = () => {
            const currentMonth = new Date().getMonth();
            const lastMonth = Number(localStorage.getItem("lastUpdatedMonth"));

            if (currentMonth !== lastMonth) {
                localStorage.setItem("lastUpdatedMonth", currentMonth.toString());
                void updateRevenueGrowthData();
                void updateSubscriptionsData();
            }
        };

        checkMonthChange();
        void updateRevenueGrowthData();
        void updateSubscriptionsData();

        const interval = setInterval(checkMonthChange, 1000 * 60 * 60);
        return () => clearInterval(interval);
    }, [revenue]);

    // Helper functions
    const getData = (plan) => {
        if (plan.name === "Standard") return standardData;
        if (plan.name === "Premium") return premiumData;
        return basicData;
    };

    const getSpecificRevenue = (arr) => {
        if (arr.length === 0) return 0;
        return arr.reduce((acc, cur) => acc + cur.price, 0);
    };

    const isNewTimeAgo = (date) => {
        const now = new Date();
        const seconds = Math.floor((now - new Date(date)) / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);
        const months = Math.floor(days / 30);

        return months <= 1;

    }

    const newUsers = users.filter((user) => isNewTimeAgo(user.createdAt)).length || 0;

    return (
        <div className="flex flex-col justify-start items-start bg-black w-[1230px] h-[660px] fixed top-[80px] left-[300px] overflow-x-hidden overflow-y-auto text-white border border-gray-200 px-10 pb-6 gap-6 scroll-hide">
            <div className="flex items-center justify-between w-full">
                <div className="flex flex-col items-start justify-between p-6">
                    <h2 className="text-white font-[900] leading-tight text-[25px]">
                        Subscription Management
                    </h2>
                    <p className="text-gray-400">
                        Monitor plans, revenue, and user subscriptions
                    </p>
                </div>

                <div className="flex items-center justify-start gap-6">
                    {periods.map((period, idx) => (
                        <span key={idx} onClick={() => setActivePeriod(idx)} className={`${activePeriod === idx ? "bg-purple-600 border-gray-400/20" : "bg-gray-400/40 border-gray-400/20"} px-4 py-2 rounded-[10px] border cursor-pointer`}>
                            <p className="text-white/90 font-semibold">
                                {period}
                            </p>
                        </span>
                    ))}
                </div>
            </div>

            <div className="flex items-start justify-between w-full gap-4">
                <div className="flex flex-col items-start justify-center gap-4 p-6 min-w-[280px] rounded-[20px] bg-green-600/20 text-green-400 border border-green-400/20">
                    <div className="flex items-center justify-between w-full">
                        <span className="bg-green-600/30 p-3 rounded-[12px] border border-green-400/20">
                            <DollarSign width={"25px"} height={"25px"}/>
                        </span>
                        <p className="font-bold text-gray-300 text-[20px]">0%</p> {/*Hardcoded placeholder*/}
                    </div>

                    <div className="flex flex-col items-start justify-center w-full">
                        <h2 className="text-white font-bold text-[30px]">{`R${revenue}`}</h2>
                        <p className="text-gray-400">Total Revenue</p>
                    </div>
                </div>

                <div className="flex flex-col items-start justify-center gap-4 p-6 min-w-[280px] rounded-[20px] bg-blue-600/20 text-blue-400 border border-blue-400/20">
                    <div className="flex items-center justify-between w-full">
                        <span className="bg-blue-600/30 p-3 rounded-[12px] border border-blue-400/20">
                            <Users/>
                        </span>
                        <p className="font-bold text-gray-300 text-[20px]">0 new</p>
                    </div>

                    <div className="flex flex-col items-start justify-center w-full">
                        <h2 className="text-white font-bold text-[30px]">{numActiveUsers}</h2>
                        <p className="text-gray-400">Active Subscribers</p>
                    </div>
                </div>

                <div className="flex flex-col items-start justify-center gap-4 p-6 min-w-[280px] rounded-[20px] bg-purple-600/20 text-purple-400 border border-purple-400/20">
                    <div className="flex items-center justify-between w-full">
                        <span className="bg-purple-600/30 p-3 rounded-[12px] border border-purple-400/20">
                            <TrendingUp/>
                        </span>
                        <p className="font-bold text-gray-300 text-[20px]">0%</p>
                    </div>

                    <div className="flex flex-col items-start justify-center w-full">
                        <h2 className="text-white font-bold text-[30px]">{newUsers}</h2>
                        <p className="text-gray-400">New This Month</p>
                    </div>
                </div>

                <div className="flex flex-col items-start justify-center gap-4 p-6 min-w-[280px] rounded-[20px] bg-red-600/20 text-red-400 border border-red-400/20">
                    <div className="flex items-center justify-between w-full">
                        <span className="bg-red-600/30 p-3 rounded-[12px] border border-red-400/20">
                            <TrendingDown/>
                        </span>
                        <p className="font-bold text-gray-300 text-[20px]">0%</p>
                    </div>

                    <div className="flex flex-col items-start justify-center w-full">
                        <h2 className="text-white font-bold text-[30px]">1</h2>
                        <p className="text-gray-400">Churn Rate</p>
                    </div>
                </div>
            </div>

            <div className="flex  items-start justify-between w-full">
                {plans.map((plan, index) => (
                    <div key={index} className="flex flex-col items-start justify-center gap-4 p-6 min-w-[32%] rounded-[20px] bg-gray-400/10 border border-gray-400/20">
                        <div className="flex flex-col items-start justify-center w-full gap-3 border-b border-b-gray-400/20 pb-4">
                            <div className="flex items-center justify-between w-full">
                                <div>
                                    <h2 className="text-white font-bold text-[30px]">{plan.name}</h2>
                                    <p className="text-gray-400 font-[800]">
                                     <span className="text-purple-400 font-[800] text-[30px]">
                                        {`R${plan.price}`}
                                    </span>/mo
                                    </p>
                                </div>

                                <span className={`${colors[index]} p-4 rounded-[20px]`}>
                                    <Award className="w-[35px] h-[35px]"/>
                                </span>
                            </div>

                            <div className="flex flex-col items-start justify-center w-full gap-2">
                                <div className="flex items-center justify-between w-full">
                                    <p className="text-gray-500">Active Users</p>
                                    <h2 className="text-white font-bold">{getData(plan).length}</h2>
                                </div>

                                <div className="w-full h-[8px] rounded-[2rem] bg-gray-700 relative">
                                    <div className={`${progressColors[index]} h-[8px] w-[25%] rounded-[2rem] absolute`}></div>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col items-start justify-center w-full gap-3">
                            <div className="flex items-center justify-between w-full">
                                <p className="text-gray-500 text-[15px]">Monthly Revenue</p>
                                <span className="font-[800] text-green-400 text-[20px]">{getSpecificRevenue(getData(plan))}</span>
                            </div>

                            <div className="flex items-center justify-between w-full">
                                <p className="text-gray-500 text-[12px]">Growth</p>
                                <span className=" text-green-400 text-[14px]">+5.2%</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex items-center justify-start gap-4 w-full">
                <div className="flex flex-col items-start justify-between bg-gray-400/10 border border-gray-400/50 p-6 rounded-[20px]  w-[50%] h-[430px]">
                    <div className="flex flex-col items-center justify-start w-full gap-2 border-b border-b-gray-400/30">
                        <div className="flex items-center justify-start w-full gap-2">
                            <Calendar className="text-purple-400"/>

                            <h2 className="text-white font-[900] leading-tight text-[22px]">
                                Subscription Trends (6 Months)
                            </h2>
                        </div>

                        <SubscriptionTrends />
                    </div>

                    <div className="flex justify-center items-center w-full h-[100%] gap-6 pt-4">
                        <div className="flex items-center justify-start gap-2">
                            <span className="w-[14px] h-[14px] bg-[#22c55e] rounded-[50%]"></span>
                            <p>Basic</p>
                        </div>

                        <div className="flex items-center justify-start gap-2">
                            <span className="w-[14px] h-[14px] bg-[#3b82f6] rounded-[50%]"></span>
                            <p>Standard</p>
                        </div>

                        <div className="flex items-center justify-start gap-2">
                            <span className="w-[14px] h-[14px] bg-[#a855f7] rounded-[50%]"></span>
                            <p>Premium</p>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col items-start justify-between bg-gray-400/10 border border-gray-400/50 p-6 rounded-[20px]  w-[50%] h-[430px]">
                    <div className="flex flex-col items-center justify-start w-full gap-2 border-b border-b-gray-400/30 pb-6">
                        <div className="flex items-center justify-start w-full gap-2">
                            <CreditCard className="text-purple-400"/>

                            <h2 className="text-white font-[900] leading-tight text-[22px]">
                                Payment Methods
                            </h2>
                        </div>

                        <div className="flex flex-col items-start justify-center w-full gap-4">
                            <div className="flex flex-col items-start justify-center w-full gap-2">
                                <div className="flex items-center justify-between w-full gap-2">
                                    <h2 className="text-white font-bold">Credit Card</h2>

                                    <div className="flex items-center justify-end gap-2">
                                        <p className="text-gray-400 text-[12px]">12,890 users</p>
                                        <span className="font-bold text-purple-400">59%</span>
                                    </div>
                                </div>

                                <div className="w-full h-[8px] rounded-[2rem] bg-gray-700 relative">
                                    <div className={`${progressColors[2]} h-[8px] w-[59%] rounded-[2rem] absolute`}></div>
                                </div>
                            </div>

                            <div className="flex flex-col items-start justify-center w-full gap-2">
                                <div className="flex items-center justify-between w-full gap-2">
                                    <h2 className="text-white font-bold">Debit Card</h2>

                                    <div className="flex items-center justify-end gap-2">
                                        <p className="text-gray-400 text-[12px]">5,450 users</p>
                                        <span className="font-bold text-purple-400">25%</span>
                                    </div>
                                </div>

                                <div className="w-full h-[8px] rounded-[2rem] bg-gray-700 relative">
                                    <div className={`${progressColors[2]} h-[8px] w-[25%] rounded-[2rem] absolute`}></div>
                                </div>
                            </div>

                            <div className="flex flex-col items-start justify-center w-full gap-2">
                                <div className="flex items-center justify-between w-full gap-2">
                                    <h2 className="text-white font-bold">PayPal</h2>

                                    <div className="flex items-center justify-end gap-2">
                                        <p className="text-gray-400 text-[12px]">2,180 users</p>
                                        <span className="font-bold text-purple-400">10%</span>
                                    </div>
                                </div>

                                <div className="w-full h-[8px] rounded-[2rem] bg-gray-700 relative">
                                    <div className={`${progressColors[2]} h-[8px] w-[10%] rounded-[2rem] absolute`}></div>
                                </div>
                            </div>

                            <div className="flex flex-col items-start justify-center w-full gap-2">
                                <div className="flex items-center justify-between w-full gap-2">
                                    <h2 className="text-white font-bold">Bank Transfer</h2>

                                    <div className="flex items-center justify-end gap-2">
                                        <p className="text-gray-400 text-[12px]">1,270 users</p>
                                        <span className="font-bold text-purple-400">6%</span>
                                    </div>
                                </div>

                                <div className="w-full h-[8px] rounded-[2rem] bg-gray-700 relative">
                                    <div className={`${progressColors[2]} h-[8px] w-[6%] rounded-[2rem] absolute`}></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-start justify-between w-full h-full gap-2 pt-8">
                        <p className="text-gray-400 text-[14px]">Total Transactions</p>
                        <h2 className="text-white font-bold text-[20px]">21,790</h2>
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-start w-full gap-4">
                <div className="flex flex-col items-start justify-start bg-gray-400/10 border border-gray-400/50 p-6 rounded-[20px] gap-8 w-[800px] h-[590px]">
                    <div className="flex items-center justify-start w-full gap-2">
                        <h2 className="text-white font-[900] leading-tight text-[22px]">
                            Recent Subscription Activities
                        </h2>
                    </div>

                    <div className="flex flex-col items-center justify-start w-full gap-4">
                        {activities.map((item, index) => (
                            <div key={index} className="flex items-center justify-between w-full gap-2 bg-gray-400/10 px-6 py-3 rounded-[1rem] hover:bg-gray-400/15">
                                <div className="flex items-center justify-start w-full gap-4">
                                    <span>
                                        {item.icon}
                                    </span>

                                    <div className="flex flex-col">
                                        <h2 className="text-white text-[16px] font-bold">{item.user}</h2>
                                        <p className="text-[12px] text-gray-500">{item.activity}</p>
                                    </div>
                                </div>

                                <div className="flex flex-col justify-center items-end w-full">
                                    <span className={`${item.price > 0 ? "text-green-400 " : "text-red-400"} font-bold text-[14px]`}>
                                        {`${item.price > 0 ? "+" + `R${item.price}` : "-" + `R${Math.abs(item.price)}`}`}
                                    </span>
                                    <p className="text-[12px] text-gray-500">{item.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col items-start justify-start gap-4  w-[430px] h-[590px] bg-gray-400/10 border border-gray-400/50 p-6 rounded-[20px]">
                    <div className="flex items-center justify-start w-full gap-2">
                        <h2 className="text-white font-[900] leading-tight text-[22px]">
                            Churn Reasons
                        </h2>
                    </div>

                    <div className="flex flex-col items-center justify-start w-full gap-8 pb-6">
                        <div className="flex flex-col items-center justify-center w-full gap-1">
                            <div className="flex items-center justify-between w-full gap-2">
                                <h2 className="text-white font-semibold leading-tight text-[12px]">Price too high</h2>
                                <p className="font-bold text-red-300 text-[12px]">38%</p>
                            </div>

                            <div className="w-full h-[8px] rounded-[2rem] bg-gray-700 relative">
                                <div className="bg-linear-to-r from-orange-600 to-orange-500 h-[8px] w-[38%] rounded-[2rem] absolute"></div>
                            </div>
                        </div>

                        <div className="flex flex-col items-center justify-center w-full gap-1">
                            <div className="flex items-center justify-between w-full gap-2">
                                <h2 className="text-white font-semibold leading-tight text-[12px]">Content not relevant</h2>
                                <p className="font-bold text-red-300 text-[12px]">25%</p>
                            </div>

                            <div className="w-full h-[8px] rounded-[2rem] bg-gray-700 relative">
                                <div className="bg-linear-to-r from-orange-600 to-orange-500 h-[8px] w-[25%] rounded-[2rem] absolute"></div>
                            </div>
                        </div>

                        <div className="flex flex-col items-center justify-center w-full gap-1">
                            <div className="flex items-center justify-between w-full gap-2">
                                <h2 className="text-white font-semibold leading-tight text-[12px]">Technical issues</h2>
                                <p className="font-bold text-red-300 text-[12px]">15%</p>
                            </div>

                            <div className="w-full h-[8px] rounded-[2rem] bg-gray-700 relative">
                                <div className="bg-linear-to-r from-orange-600 to-orange-500 h-[8px] w-[15%] rounded-[2rem] absolute"></div>
                            </div>
                        </div>

                        <div className="flex flex-col items-center justify-center w-full gap-1">
                            <div className="flex items-center justify-between w-full gap-2">
                                <h2 className="text-white font-semibold leading-tight text-[12px]">Found alternative</h2>
                                <p className="font-bold text-red-300 text-[12px]">15%</p>
                            </div>

                            <div className="w-full h-[8px] rounded-[2rem] bg-gray-700 relative">
                                <div className="bg-linear-to-r from-orange-600 to-orange-500 h-[8px] w-[14%] rounded-[2rem] absolute"></div>
                            </div>
                        </div>

                        <div className="flex flex-col items-center justify-center w-full gap-1">
                            <div className="flex items-center justify-between w-full gap-2">
                                <h2 className="text-white font-semibold leading-tight text-[12px]">Other</h2>
                                <p className="font-bold text-red-300 text-[12px]">7%</p>
                            </div>

                            <div className="w-full h-[8px] rounded-[2rem] bg-gray-700 relative">
                                <div className="bg-linear-to-r from-orange-600 to-orange-500 h-[8px] w-[7%] rounded-[2rem] absolute"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}