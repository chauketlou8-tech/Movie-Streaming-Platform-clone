import { useEffect, useState } from "react";
import { Plus, SquarePen, Trash, X } from "lucide-react"
import createUser from "../../admin/createUser.js";
import populateGrowthData from "../../../populateGrowthData.js";

export default function Users({ users, deleteSelectedUser, updateSelectedUser, sendMessageEntered, setUsers }) {

    const [selectedUser, setSelectedUser] = useState({});
    const [showSelectedUser, setShowSelectedUser] = useState(false);
    const [deletingUser, setDeletingUser] = useState({});
    const [isShowDeleteUser, setIsShowDeleteUser] = useState(false);
    const [updatedUser, setUpdatedUser] = useState({});
    const [isShowUpdateUser, setIsShowUpdateUser] = useState(false);
    const [message, setMessage] = useState("");
    const [isShowSendMessage, setShowSendMessage] = useState(false);
    const [subject, setSubject] = useState("");
    const [isShowAddNewUser, setShowAddNewUser] = useState(false);
    const [addingNewUser, setAddingNewUser] = useState(false);

    const [addName, setAddName] = useState("");
    const [addEmail, setAddEmail] = useState("");
    const [addPlan, setAddPlan] = useState({
        name: "Basic",
        quality: "720p, 1 device",
        price: 99
    });
    const [addStatus, setAddStatus] = useState("Active");

    useEffect(() => {
        const updateGrowthData = async () => {
            if (users) {
                await populateGrowthData(users);
            }
        }

        const checkMonthChange = () => {
            const currentMonth = new Date().getMonth();
            if (currentMonth !== Number(localStorage.getItem("lastUpdatedMonth"))) {
                localStorage.setItem("lastUpdatedMonth", currentMonth.toString());
                void updateGrowthData();
            }
        };

        const interval = setInterval(checkMonthChange, 1000 * 60 * 60);
        checkMonthChange();

        void updateGrowthData();
        return () => clearInterval(interval);
    }, [users]);

    //HELPER FUNCTIONS
    const joined = (date) => {
        return date.split("T")[0];
    }

    const formatName = (name) => {
        const FormatedName = name.split(" ");
        if (FormatedName.length <= 1) return FormatedName[0];

        return FormatedName[0] + " " + FormatedName[FormatedName.length - 1] ;
    }

    const planName = (name) => {
        if (name === "Premium") {
            return "bg-purple-600/20 text-purple-400 border border-purple-400/20"
        }
        else if (name === "Basic") {
            return "bg-gray-600/20 text-gray-400 border border-gray-400/20";
        }
        return "bg-blue-600/20 text-blue-400 border border-blue-400/20"//for standard
    }

    const getNameChars = (name) => {
        if (name) {
            name = name.split(" ");

            if (name.length <= 1) return name[0].charAt(0).toUpperCase() + name[0].charAt(1).toUpperCase();
            return name[0].charAt(0).toUpperCase() + name[1].charAt(0).toUpperCase();
        }
    }

    const selectUser = (user) => {
        setSelectedUser(user);
        setShowSelectedUser(true);
    }

    const closeSelectedUser = () => {
        setShowSelectedUser(false);
        setSelectedUser({});
    }

    const showDeleteUser = (user) => {
        setDeletingUser(user);
        setIsShowDeleteUser(true);
    }

    const showUpdateUser = (user) => {
        setUpdatedUser(user);
        setIsShowUpdateUser(true);
    }

    function changeName(e) {
        setUpdatedUser(prev => ({...prev, name: e.target.value}));
    }

    function changeEmail(e) {
        setUpdatedUser(prev => ({...prev, email: e.target.value}));
    }

    function changePlan(e) {
        setUpdatedUser(prev => ({...prev, plan: {
            ...prev.plan,
                name: e.target.value,
                quality: getUpdatedPlanQuality(e.target.value),
                price: getUpdatedPlanPrice(e.target.value),
            }}));
    }
    //for adding a new user
    function changeAddPlan(e) {
        setAddPlan({
            name: e.target.value,
            quality: getUpdatedPlanQuality(e.target.value),
            price: getUpdatedPlanPrice(e.target.value),
        })
    }

    const getUpdatedPlanQuality = (name) => {
        if (name === "Standard") return "1080p, 2 devices";
        else if (name === "Premium") return "4k, 4 devices";
        return "720p, 1 device"; //for basic
    }

    const getUpdatedPlanPrice = (name) => {
        if (name === "Standard") return 149;
        else if (name === "Premium") return 199;
        return 99; //for basic
    }

    function changeStatus(e) {
        setUpdatedUser(prev => ({...prev, status: e.target.value}));
    }

    function suspendUser() {
        const newStatus = selectedUser.status === "Active" ? "Suspended" : "Active";
        const updated = { ...selectedUser, status: newStatus };

        setUpdatedUser(updated);
        setSelectedUser(updated);
        updateSelectedUser(updated, setUpdatedUser, setIsShowUpdateUser);
    }

    function userStatusColors(user) {
        if(user.status === "Suspended") return "text-red-400 bg-red-600/30 border border-red-400/20";
        else if (user.status === "Inactive") return "bg-gray-600/20 text-gray-400 border border-gray-400/20"
        return "bg-green-600/20 text-green-400 border border-green-400/20" //for active
    }


    function sendMessage() {
        if(!message || !subject) {
            return alert("Please fill in all fields.");
        }

        sendMessageEntered(message, subject);
    }

    async function AddUser() {
        const startTime = Date.now();
        const minLoadingTime = 3500;

        if (!addName || !addEmail) {
            return alert("Please fill in all fields.");
        }

        setAddingNewUser(true);

        /*model
        name,
        email,
        password,
        favouriteGenres,
        plan,
        isAdmin (set in backend),
        status
         */
        const user = {
            name: addName,
            email: addEmail,
            password: "guestUser",
            favouriteGenres: ["Action"],//default
            plan: addPlan,
            status: addStatus,
        }

        try {
            const { user: newUser } = await createUser(user);

            const deltaTime = Date.now() - startTime;
            const remainingTime = minLoadingTime - deltaTime;

            if (newUser) {
                setUsers(prev => [newUser, ...prev]);
                setShowAddNewUser(false);
                setAddName("");
                setAddEmail("");
                setAddPlan({
                    name: "Basic",
                    quality: "720p, 1 device",
                    price: 99
                });
                setAddStatus("Active");
            }

            setAddingNewUser(false);

            setTimeout(() => {
                setAddingNewUser(false);
                setShowAddNewUser(false);
            }, remainingTime > 0 ? remainingTime : 0);
        }
        catch (e) {
            console.log(e);
            return null;
        }
    }

    return (
        <div className="flex flex-col justify-start items-start bg-black w-[1230px] h-[660px] fixed top-[80px] left-[300px] pb-6 overflow-x-hidden overflow-y-auto text-white border border-gray-200 px-10 gap-6 scroll-hide">
            <div className="flex justify-between items-center w-full pt-8 gap-4">
                <div className="flex flex-col items-start justify-between">
                    <h2 className="text-white font-bold text-[30px]">User Management</h2>
                    <p className="text-gray-500">Manage and monitor platform users</p>
                </div>
                <button onClick={() => setShowAddNewUser(true)} className="flex bg-purple-600 p-[10px] rounded-[10px] hover:bg-purple-700 transition-all duration-250"><Plus/> Add User</button>
            </div>

            <div className="w-full">
                <div className="flex items-center justify-between bg-gray-400/20 w-full rounded-t-[20px] p-6 border border-gray-600/50 border-b-0">
                        <span className="min-w-[250px] text-gray-300 font-bold text-[16px] opacity-[0.6]">
                            User
                        </span>

                    <span className="text-gray-300 font-bold text-[16px] opacity-[0.6]">
                            Plan
                        </span>

                    <span className="text-gray-300 font-bold text-[16px] opacity-[0.6]">
                            Status
                        </span>

                    <span className="text-gray-300 font-bold text-[16px] opacity-[0.6]">
                            Joined
                        </span>

                    <span className="text-gray-300 font-bold text-[16px] opacity-[0.6]">
                            Last Active
                        </span>

                    <span className="text-gray-300 font-bold text-[16px] opacity-[0.6]">
                            Revenue
                        </span>

                    <span className="text-gray-300 font-bold text-[16px] opacity-[0.6]">
                            Actions
                        </span>
                </div>

                <div className="flex flex-col justify-start items-start w-full bg-gray-400/10 border border-gray-600/50 border-t-0 px-0 rounded-b-[20px]">
                    {users.length > 0 && (
                        users.map((user, index) => (
                            <div onClick={() => {selectUser(user)}} key={index} className="flex items-center justify-between w-full cursor-pointer border-b p-6 border-b-gray-400 last:border-b-0 hover:bg-gray-400/10">
                                <div className="flex items-center gap-4 min-w-[250px]">
                                    <span className="flex justify-center items-center bg-linear-to-bl from-blue-400 to-purple-400 p-4 rounded-[50%] w-[40px] h-[40px]">
                                        <p className="font-bold text-[20px]">{getNameChars(user.name)}</p>
                                    </span>

                                    <div className='flex flex-col items-start w-full'>
                                        <h2 className="font-bold text-white text-[16px]">{formatName(user.name)}</h2>
                                        <p className="text-gray-500 text-[12px]">{user.email}</p>
                                    </div>
                                </div>

                                <div className="flex items-center justify-start w-[50px]">
                                    <span className={`${planName(user.plan.name)} rounded-[1rem] px-[12px] py-[3px] text-[13px]`}>
                                        <p className="font-bold">{user.plan.name}</p>
                                    </span>
                                </div>

                                <span className={`${userStatusColors(user)} rounded-[1rem] px-[12px] py-[3px] text-[13px]`}>
                                    <p className="font-bold">{user.status}</p>
                                </span>

                                <span className="flex justify-start w-[50px] whitespace-nowrap">
                                    <p className="text-[14px] text-gray-300">{joined(user.createdAt)}</p>
                                </span>

                                <span className="flex justify-start items-center ml-[20px]">
                                    <p className="text-[14px] text-gray-300">2 hours ago</p>
                                </span>

                                <span className="ml-[20px] mr-[30px]">
                                    <p className="text-white font-bold">{`R${user.plan.price}`}</p>
                                </span>

                                <div className="flex items-center gap-4 ">
                                    <span className="">
                                        <SquarePen className="w-[20px] h-[20px]" onClick={(e) => {
                                            e.stopPropagation();
                                            showUpdateUser(user);
                                        }}/>
                                    </span>

                                    <span>
                                        <Trash className="w-[20px] h-[20px]" onClick={(e) => {
                                            e.stopPropagation();
                                            showDeleteUser(user);
                                        }}/>
                                    </span>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {showSelectedUser &&
                <div className="fixed top-0 left-0 backdrop-blur-[1px] bg-black/60 w-screen h-screen flex justify-center items-center">
                    <div className="flex flex-col bg-[#111] w-fit min-w-[700px] rounded-[20px] border border-gray-600/50">
                        <div className="flex justify-between items-center w-full p-5 px-7 border-b border-b-gray-400">
                            <div>
                                <div className="flex items-center gap-4 min-w-[250px]">
                                    <span className="flex justify-center items-center bg-linear-to-bl from-blue-600 to-purple-500 p-6 rounded-[50%] w-[40px] h-[40px]">
                                        <p className="font-bold text-[20px]">{getNameChars(selectedUser.name)}</p>
                                    </span>

                                    <div className='flex flex-col items-start w-full'>
                                        <h2 className="font-bold text-white text-[18px]">{formatName(selectedUser.name)}</h2>
                                        <p className="text-gray-500 text-[14px]">{selectedUser.email}</p>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <X className="w-[20px] h-[20px] cursor-pointer" onClick={closeSelectedUser}/>
                            </div>
                        </div>

                        <div className="flex flex-col justify-between items-start w-full p-5 border-b border-b-gray-400 gap-4">
                            <div className="flex justify-between items-center w-full p-2 gap-4">
                            <span className="flex flex-col justify-center items-start min-w-[200px] bg-[#181818] px-[18px] py-[16px] rounded-[1rem] border border-gray-400/20">
                                <p className="text-[12px] text-gray-400">Plan</p>
                                <h2 className="font-bold text-white text-[20px]">{selectedUser.plan.name}</h2>
                            </span>

                                <span className="flex flex-col justify-center items-start min-w-[200px] bg-[#181818] px-[18px] py-[16px] rounded-[1rem] border border-gray-400/20">
                                <p className="text-[12px] text-gray-400">Status</p>
                                <h2 className="font-bold text-white text-[20px]">{selectedUser.status}</h2>
                            </span>

                                <span className="flex flex-col justify-center items-start min-w-[200px] bg-[#181818] px-[18px] py-[16px] rounded-[1rem] border border-gray-400/20">
                                <p className="text-[12px] text-gray-400">Revenue</p>
                                <h2 className="font-bold text-white text-[20px]">{`R${selectedUser.plan.price}`}</h2>
                            </span>
                            </div>

                            <div className="flex flex-col justify-center items-start w-full ">
                            <span className="flex justify-between items-center w-full p-2 border-b border-b-gray-600/20">
                                <p className="text-[14px] text-gray-400">Joined</p>
                                <h3 className="font-bold text-white text-[16px]">{joined(selectedUser.createdAt)}</h3>
                            </span>

                                <span className="flex justify-between items-center w-full p-2 pt-4 border-b border-b-gray-600/20">
                                <p className="text-[14px] text-gray-400">Last Active</p>
                                <h3 className="font-bold text-white text-[16px]">2 hours ago</h3>
                            </span>

                                <span className="flex justify-between items-center w-full p-2 pt-4 border-b border-b-gray-600/20">
                                <p className="text-[14px] text-gray-400">Total Watch Time</p>
                                <h3 className="font-bold text-white text-[16px]">0</h3>
                            </span>

                                <span className="flex justify-between items-center w-full p-2 pt-4">
                                <p className="text-[14px] text-gray-400">Content Watched</p>
                                <h3 className="font-bold text-white text-[16px]">0</h3>
                            </span>
                            </div>
                        </div>

                        <div className="flex justify-start items-center w-full p-6 gap-3">
                            <button onClick={() => {
                                setShowSelectedUser(false);
                                setShowSendMessage(true);
                            }} className="flex justify-center items-center w-[40%] text-[16px] bg-gray-600/10 px-4 py-2 rounded-[10px] border border-gray-400/20 text-white font-semibold hover:bg-gray-400/10">Send Message</button>
                            <button onClick={() => {
                                closeSelectedUser();
                                showUpdateUser(selectedUser);
                            }} className="flex justify-center items-center w-[40%] text-[16px] bg-purple-600 px-4 py-2 rounded-[10px] text-white font-semibold hover:bg-purple-600/80">Edit User</button>

                            {selectedUser.status === "Active"
                                ?
                                <button onClick={suspendUser} className="flex justify-center items-center w-[20%] text-[16px] bg-red-600/15 px-4 py-2 rounded-[10px] border border-gray-400/20 text-red-400 font-semibold hover:bg-red-600/30">Suspend</button>
                                :
                                <button onClick={suspendUser} className="flex justify-center items-center w-[20%] text-[16px] bg-green-600/15 px-4 py-2 rounded-[10px] border border-gray-400/20 text-green-400 font-semibold hover:bg-green-600/30">Reactivate</button>
                            }
                        </div>
                    </div>
                </div>
            }

            {isShowDeleteUser &&

                <div className="fixed top-0 left-0 backdrop-blur-[1px] bg-black/60 w-screen h-screen flex justify-center items-center">
                    <div className="flex flex-col bg-[#111] w-fit min-w-[700px] rounded-[20px] border border-gray-600/50">
                        <div className="flex justify-between items-center w-full p-6 px-7 border-b border-b-gray-400">
                            <h2 className="text-white font-bold text-[25px]">
                                Delete User
                            </h2>

                            <X className="w-[20px] h-[20px] cursor-pointer" onClick={() => {
                                setIsShowDeleteUser(false);
                                setDeletingUser({});
                            }}/>
                        </div>

                        <div className="flex flex-col justify-between items-start w-full p-6 border-b border-b-gray-400">
                            <p>Are you sure you want to delete the user <span>{formatName(deletingUser.name)}</span>?</p>
                        </div>

                        <div className="flex justify-end items-center w-full p-6 gap-3">
                            <button onClick={() => {
                                setIsShowDeleteUser(false);
                                setDeletingUser({});
                            }} className="flex justify-center items-center w-[12%] text-[16px] bg-gray-600/10 px-4 py-2 rounded-[10px] border border-gray-400/20 text-white font-semibold hover:bg-gray-400/10">Cancel</button>
                            <button onClick={() => deleteSelectedUser(deletingUser, setDeletingUser, setIsShowDeleteUser)} className="flex justify-center items-center w-[20%] text-[16px] bg-red-600 px-4 py-2 rounded-[10px] border border-gray-400/20 text-white font-semibold hover:bg-red-600/90">Delete User</button>
                        </div>
                    </div>
                </div>
            }

            {isShowUpdateUser &&

                <div className="fixed top-0 left-0 backdrop-blur-[1px] bg-black/60 w-screen h-screen flex justify-center items-center">
                    <div className="flex flex-col bg-[#111] w-fit min-w-[700px] rounded-[20px] border border-gray-600/50">
                        <div className="flex justify-between items-center w-full p-6 px-7 border-b border-b-gray-400">
                            <h2 className="text-white font-bold text-[25px]">
                                Edit User
                            </h2>

                            <X className="w-[20px] h-[20px] cursor-pointer" onClick={() => {
                                setIsShowUpdateUser(false);
                                setDeletingUser({});
                            }}/>
                        </div>

                        <div className="flex flex-col justify-between items-start w-full p-6 border-b border-b-gray-400 gap-6">
                            <div className="flex flex-col justify-center items-start w-full gap-2">
                                <label htmlFor="name">Name</label>
                                <input type="text" onChange={(e) => changeName(e)} value={formatName(updatedUser.name)} className="bg-gray-600/10 w-full outline-0 px-4 py-2 rounded-[10px] border border-gray-400/20 text-white text-[14px focus:border-purple-500"/>
                            </div>

                            <div className="flex flex-col justify-center items-start w-full gap-2">
                                <label htmlFor="email">Email</label>
                                <input type="text" onChange={(e) => changeEmail(e)} value={updatedUser.email} className="bg-gray-600/10 w-full outline-0 px-4 py-2 rounded-[10px] border border-gray-400/20 text-white text-[14px focus:border-purple-500"/>
                            </div>

                            <div className="flex justify-between items-center w-full gap-3">
                                <div className="flex flex-col justify-center items-start w-full gap-2">
                                    <label htmlFor="plan">Plan</label>
                                    <select onChange={(e) => changePlan(e)} value={updatedUser.plan.name} name="plan" id="plan" className="bg-gray-600/10 w-full outline-0 p-2 rounded-[10px] border border-gray-400/20 text-white text-[14px focus:border-purple-500">
                                        <option value="Basic">Basic</option>
                                        <option value="Standard">Standard</option>
                                        <option value="Premium">Premium</option>
                                    </select>
                                </div>

                                <div className="flex flex-col justify-center items-start w-full gap-2">
                                    <label htmlFor="status">Status</label>
                                    <select onChange={(e) => changeStatus(e)} value={updatedUser.status} name="status" id="status" className="bg-gray-600/10 w-full outline-0 p-2 rounded-[10px] border border-gray-400/20 text-white text-[14px focus:border-purple-500">
                                        <option value="Active">Active</option>
                                        <option value="Inactive">Inactive</option>
                                        <option value="Suspended">Suspended</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-end items-center w-full p-6 gap-3">
                            <button onClick={() => {
                                setIsShowUpdateUser(false);
                                setUpdatedUser({});
                            }} className="flex justify-center items-center w-[12%] text-[16px] bg-gray-600/10 px-4 py-2 rounded-[10px] border border-gray-400/20 text-white font-semibold hover:bg-gray-400/10">Cancel</button>
                            <button onClick={() => updateSelectedUser(updatedUser, setUpdatedUser, setIsShowUpdateUser)} className="flex justify-center items-center w-[20%] text-[16px] bg-purple-600 px-4 py-2 rounded-[10px] border border-gray-400/20 text-white font-semibold hover:bg-purple-600/90">Update User</button>
                        </div>
                    </div>
                </div>
            }

            {isShowSendMessage &&

                <div className="fixed top-0 left-0 backdrop-blur-[1px] bg-black/60 w-screen h-screen flex justify-center items-center">
                    <div className="flex flex-col bg-[#111] w-fit min-w-[700px] rounded-[20px] border border-gray-600/50">
                        <div className="flex justify-between items-center w-full p-6 px-7 border-b border-b-gray-400">
                            <div>
                                <h2 className="text-white font-bold text-[25px]">
                                    Send Message
                                </h2>

                                <p>
                                    To: {formatName(selectedUser.name)} ({selectedUser.email})
                                </p>
                            </div>

                            <X className="w-[20px] h-[20px] cursor-pointer" onClick={() => {
                                setShowSendMessage(false);
                                setMessage("");
                            }}/>
                        </div>

                        <div className="flex flex-col justify-between items-start w-full p-6 border-b border-b-gray-400 gap-6">
                            <div className="flex flex-col justify-center items-start w-full gap-2">
                                <label htmlFor="subject">Subject</label>
                                <input onChange={(e) => {
                                    setSubject(e.target.value);
                                }} type="text" placeholder="Enter message subject" className="bg-gray-600/10 w-full outline-0 px-4 py-2 rounded-[10px] border border-gray-400/20 text-white text-[14px focus:border-purple-500"/>
                            </div>

                            <div className="flex flex-col justify-center items-start w-full gap-2">
                                <label htmlFor="message">Message</label>
                                <textarea rows={10} onChange={(e) => {
                                    setMessage(e.target.value);
                                }} placeholder="Enter your message" className="bg-gray-600/10 w-full outline-0 px-4 py-2 rounded-[10px] border border-gray-400/20 text-white text-[14px focus:border-purple-500"/>
                            </div>
                        </div>

                        <div className="flex justify-end items-center w-full p-6 gap-3">
                            <button onClick={() => {
                                setShowSendMessage(false);
                                setMessage("");
                            }} className="flex justify-center items-center w-[12%] text-[16px] bg-gray-600/10 px-4 py-2 rounded-[10px] border border-gray-400/20 text-white font-semibold hover:bg-gray-400/10">Cancel</button>
                            <button onClick={sendMessage} className="flex justify-center items-center w-[20%] text-[16px] bg-purple-600 px-4 py-2 rounded-[10px] border border-gray-400/20 whitespace-nowrap text-white font-semibold hover:bg-purple-600/90">Send Message</button>
                        </div>
                    </div>
                </div>
            }

            {isShowAddNewUser &&

                <div className="fixed top-0 left-0 backdrop-blur-[1px] bg-black/60 w-screen h-screen flex justify-center items-center">
                    <div className="flex flex-col bg-[#111] w-fit min-w-[700px] rounded-[20px] border border-gray-600/50">
                        <div className="flex justify-between items-center w-full p-6 px-7 border-b border-b-gray-400">
                            <h2 className="text-white font-bold text-[25px]">
                                Add New User
                            </h2>

                            <X onClick={() => setShowAddNewUser(false)} className="w-[20px] h-[20px] cursor-pointer" />
                        </div>

                        <div className="flex flex-col justify-between items-start w-full p-6 border-b border-b-gray-400 gap-6">
                            <div className="flex flex-col justify-center items-start w-full gap-2">
                                <label htmlFor="name">Name</label>
                                <input onChange={(e) => setAddName(e.target.value)} placeholder="Enter user name" type="text" className="bg-gray-600/10 w-full outline-0 px-4 py-2 rounded-[10px] border border-gray-400/20 text-white text-[14px focus:border-purple-500"/>
                            </div>

                            <div className="flex flex-col justify-center items-start w-full gap-2">
                                <label htmlFor="email">Email</label>
                                <input onChange={(e) => setAddEmail(e.target.value)} placeholder="Enter user email" type="text" className="bg-gray-600/10 w-full outline-0 px-4 py-2 rounded-[10px] border border-gray-400/20 text-white text-[14px focus:border-purple-500"/>
                            </div>

                            <div className="flex justify-between items-center w-full gap-3">
                                <div className="flex flex-col justify-center items-start w-full gap-2">
                                    <label htmlFor="plan">Plan</label>
                                    <select onChange={(e) => changeAddPlan(e)} name="plan" id="plan" className="bg-gray-600/10 w-full outline-0 p-2 rounded-[10px] border border-gray-400/20 text-white text-[14px focus:border-purple-500">
                                        <option value="Basic">Basic</option>
                                        <option value="Standard">Standard</option>
                                        <option value="Premium">Premium</option>
                                    </select>
                                </div>

                                <div className="flex flex-col justify-center items-start w-full gap-2">
                                    <label htmlFor="status">Status</label>
                                    <select onChange={(e) => setAddStatus(e.target.value)} name="status" id="status" className="bg-gray-600/10 w-full outline-0 p-2 rounded-[10px] border border-gray-400/20 text-white text-[14px focus:border-purple-500">
                                        <option value="Active">Active</option>
                                        <option value="Inactive">Inactive</option>
                                        <option value="Suspended">Suspended</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-end items-center w-full p-6 gap-3">
                            <button onClick={() => setShowAddNewUser(false)} className="flex justify-center items-center w-[12%] text-[16px] bg-gray-600/10 px-4 py-2 rounded-[10px] border border-gray-400/20 text-white font-semibold hover:bg-gray-400/10">Cancel</button>
                            {addingNewUser ?
                                <button className="flex justify-center items-center w-[20%] text-[16px] bg-purple-600 px-4 py-2 rounded-[10px] border border-gray-400/20 text-white font-semibold hover:bg-purple-600/90 animate-pulse">Adding...</button>
                                :
                                <button onClick={AddUser} className="flex justify-center items-center w-[20%] text-[16px] bg-purple-600 px-4 py-2 rounded-[10px] border border-gray-400/20 text-white font-semibold hover:bg-purple-600/90">Add User</button>
                            }
                        </div>
                    </div>
                </div>
            }
        </div>
    )
}