import Overview from "./Admin/Overview.jsx";
import Users from "./Admin/Users.jsx";
import Content from "./Admin/Content.jsx";
import Analytics from "./Admin/Analytics.jsx";
import Subscriptions from "./Admin/Subscriptions.jsx";
import Support from "./Admin/Support.jsx";
import Settings from "./Admin/Settings.jsx";
import Database from "./Admin/DatabasePage.jsx"
import Security from "./Admin/SecurityPage.jsx";

export default function AdminBoard({ users, activeTab, deleteSelectedUser, updateSelectedUser, sendMessageEntered, setUsers, content, loginAttempts }) {
    const pages = {
        "overview": <Overview users={users} content={content} />,
        "users": <Users users={users}
                        deleteSelectedUser={deleteSelectedUser}
                        updateSelectedUser={updateSelectedUser}
                        sendMessageEntered={sendMessageEntered}
                        setUsers={setUsers}
        />,
        "content": <Content content={content} />,
        "analytics": <Analytics users={users}/>,
        "subscriptions": <Subscriptions users={users}/>,
        "support": <Support/>,
        "settings": <Settings/>,
        "database": <Database/>,
        "security": <Security loginAttempts={loginAttempts} />,
    }

    return pages[activeTab];

}