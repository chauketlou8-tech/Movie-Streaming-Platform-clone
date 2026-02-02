import { Search, Bell } from "lucide-react";

export default function AdminTopBar({ searchResult, setSearchResult, getNameChars }) {


    return (
        <div className="flex justify-between items-center bg-black w-[1230px] h-[80px] fixed top-0 left-[300px] text-white border border-gray-200 px-10">
            <div className="flex items-center justify-between relative">
                <Search className="absolute left-[15px] text-gray-400" width={"19px"} height={"19px"}/>
                <input  className="p-[8px] rounded-[2rem] w-[600px] px-[40px] outline-0 bg-gray-300/15 text-white border border-gray-400/20 focus:border-purple-600"
                    placeholder="Search users, content, tickets..."
                    type="text" value={searchResult}
                    onChange={(e) => setSearchResult(e.currentTarget.value)}
                />
            </div>

            <div className="flex items-center justify-between gap-4">
                <span className="bg-gray-300/15 p-3 rounded-[50%]"><Bell width={"19px"} height={"19px"}/></span>
                <span className="flex justify-center items-center bg-linear-to-bl from-blue-400 to-purple-400 p-3 rounded-[50%] w-[35px] h-[35px]">
                    <p className="font-bold text-[16px]">{getNameChars()}</p>
                </span>
            </div>
        </div>
    )
}