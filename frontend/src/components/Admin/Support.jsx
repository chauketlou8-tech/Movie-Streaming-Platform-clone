export default function Support() {

    const history = [
        {
            id: "#0001",
            user: "Alex Rivera",
            subject: "Cannot play 4K content",
            category: "Technical",
            priority: "High",
            status: "Open",
            created: "2 hours ago",
            actions: "view"
        },
        {
            id: "#0002",
            user: "Sarah Chen",
            subject: "Billing issue - double charge",
            category: "Billing",
            priority: "Urgent",
            status: "In Progress",
            created: "5 hours ago",
            actions: "view"
        },
        {
            id: "#0003",
            user: "Marcus Johnson",
            subject: "Request to upgrade plan",
            category: "Account",
            priority: "Medium",
            status: "In Progress",
            created: "1 day ago",
            actions: "view"
        },
        {
            id: "#0004",
            user: "Emma Wilson",
            subject: "Download feature not working",
            category: "Technical",
            priority: "Low",
            status: "Resolved",
            created: "2 days ago",
            actions: "view"
        },
        {
            id: "#0005",
            user: "David Kim",
            subject: "Cancel subscription",
            category: "Account",
            priority: "Medium",
            status: "Closed",
            created: "3 days ago",
            actions: "view"
        }
    ]

    const priorityColors = (priority) => {
        const colors = {
            "High": ["bg-orange-500/20", "text-orange-300"],
            "Medium": ["bg-yellow-500/20", "text-yellow-300"],
            "Low": ["bg-gray-600/20", "text-gray-300"],
            "Urgent": ["bg-red-500/20", "text-red-300"],
        }

        return colors[priority];
    }

    const statusColors = (status) => {
        const colors = {
            "Open": ["bg-blue-500/20", "text-blue-300"],
            "In Progress": ["bg-purple-500/20", "text-purple-300"],
            "Resolved": ["bg-green-500/20", "text-green-300"],
            "Closed": ["bg-gray-600/20", "text-gray-300"],
        }

        return colors[status];
    }

    return (
        <div className="flex flex-col justify-start items-start bg-black w-[1230px] h-[660px] fixed top-[80px] left-[300px] overflow-x-hidden overflow-y-auto text-white border border-gray-200 px-10 gap-6 scroll-hide">
            <div className="flex items-center justify-between w-full">
                <div className="flex flex-col items-start justify-between p-6">
                    <h2 className="text-white font-[900] leading-tight text-[25px]">
                        Support Tickets
                    </h2>
                    <p className="text-gray-400">
                        Manage user support requests
                    </p>
                </div>

                <div className="flex items-center justify-start gap-6">
                    <span className="bg-gray-400/20 px-4 py-2 rounded-[10px] border border-gray-200/10">
                        All Tickets
                    </span>

                    <span className="bg-gray-400/20 px-4 py-2 rounded-[10px] border border-gray-200/10">
                        Open Only
                    </span>
                </div>
            </div>

            <div className="w-full">
                <table className="w-full table-fixed">
                    <thead>
                    <tr className="border-b border-gray-400/30">
                        <th className="p-4 text-left ">Ticket ID</th>
                        <th className="p-4 text-left ">User</th>
                        <th className="p-4 text-left ">Subject</th>
                        <th className="p-4 text-left ">Category</th>
                        <th className="p-4 text-left ">Priority</th>
                        <th className="p-4 text-left ">Status</th>
                        <th className="p-4 text-left ">Created</th>
                        <th className="p-4 text-left ">Actions</th>
                    </tr>
                    </thead>

                    <tbody>
                    {history.map((item, index) => (
                        <tr key={index} className="border-t border-gray-400/20 hover:bg-gray-600/10">
                            <td className="p-4">{item.id}</td>
                            <td className="p-4">{item.user}</td>
                            <td className="p-4">{item.subject}</td>
                            <td className="p-4">{item.category}</td>
                            <td className="p-4">
                                <span className={`flex justify-center items-center ${priorityColors(item.priority)[0]} ${priorityColors(item.priority)[1]} text-[12px] p-1 rounded-[20px] font-bold`}>
                                    {item.priority}
                                </span>
                            </td>
                            <td className="p-4">
                                <span className={`flex justify-center items-center ${statusColors(item.status)[0]} ${statusColors(item.status)[1]} text-[12px] p-1 rounded-[20px] font-bold `}>
                                    {item.status}
                                </span>
                            </td>
                            <td className="p-4 text-[12px] text-gray-400">{item.created}</td>
                            <td className="p-4">{item.actions}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}