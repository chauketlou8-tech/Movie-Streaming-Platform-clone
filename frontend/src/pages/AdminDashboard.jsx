import { useState, useEffect } from "react";
import getCurrentUser from "../getCurrentUser.js"
import getUsers from "../admin/getUsers.js";
import getMovies from "../admin/getMovies.js"
import AdminSidebar from "../components/AdminSideBar.jsx"
import AdminTopBar from "../components/AdminTopBar.jsx";
import AdminBoard from "../components/AdminBoard.jsx";
import deleteUser from "../admin/deleteUser.js";
import updateUser from "../admin/updateUser.js";

export default function AdminDashboard({ loginAttempts }) {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [activeTab, setActiveTab] = useState("overview");
    const [searchResult, setSearchResult] = useState("");

    const [users, setUsers] = useState([]);
    const [content, setContent] = useState([]);

    useEffect(() => {
        //gets the current user
        const getUser = async () => {
            try {
                const { data } = await getCurrentUser();
                setName(data.user.name);
                setEmail(data.user.email);
            } catch (err) {
                console.error(err);
            }
        };

        //gets all users
        const getAllUsers = async () => {
            try {
                const { data } = await getUsers();
                setUsers(data);
            }
            catch (err) {
                setUsers(null);
                console.error(err);
                return null;
            }
        }

        //gets all the movies and tv shows
        const getContent = async () => {
            try {
                const { data } = await getMovies();
                setContent(data);
            }
            catch (err) {
                setUsers(null);
                console.error(err);
                return null;
            }
        }

        void getContent();
        void getAllUsers();
        void getUser();
    }, []);

    const formatName = () => {
        const FormatedName = name.split(" ");
        if (FormatedName.length <= 1) return FormatedName[0];

        return FormatedName[0] + " " + FormatedName[FormatedName.length - 1] ;
    }

    const getNameChars = () => {
        let Name = formatName();

        if (Name) {
            Name = Name.split(" ");

            if (Name.length <= 1) return Name[0].charAt(0).toUpperCase() + Name[0].charAt(1).toUpperCase();
            return Name[0].charAt(0).toUpperCase() + Name[1].charAt(0).toUpperCase();
        }
    }

    const deleteSelectedUser = async (user, setDeletingUser, setIsShowDeleteUser) => {
        try {
            await deleteUser(user._id);

            setUsers(prev => {
                return prev.filter(u => u._id !== user._id);
            });
            setDeletingUser({});
            setIsShowDeleteUser(false);
        }
        catch (error) {
            console.log(error);
            return null;
        }
    }

    const updateSelectedUser = async (user, setUpdatedUser, setIsShowUpdateUser) => {
        try {
            await updateUser(user._id, user);

            setUsers(prev =>
                prev.map(u =>
                    u._id === user._id ? user : u
                )
            );

            setUpdatedUser({});
            setIsShowUpdateUser(false);
        }
        catch (error) {
            console.log(error);
            return null;
        }
    }

    const sendMessageEntered = async (message, subject) => {

    }

    return (
        <div className="w-screen h-screen">
            <AdminSidebar name={name} email={email} activeTab={activeTab} setActiveTab={setActiveTab} formatName={formatName}/>
            <AdminTopBar searchResult={searchResult} setSearchResult={setSearchResult} getNameChars={getNameChars}/>
            <AdminBoard users={users}
                        activeTab={activeTab}
                        deleteSelectedUser={deleteSelectedUser}
                        updateSelectedUser={updateSelectedUser}
                        sendMessageEntered={sendMessageEntered}
                        setUsers={setUsers}
                        content={content}
                        setContent={setContent}
                        loginAttempts={loginAttempts}
            />
        </div>
    );
}
