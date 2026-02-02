import { useState } from "react";
import { Plus, Eye, Star, Play, Trash, SquarePen, X, ArrowRight, Check } from "lucide-react";

export default function Content({ content }) {

    const [isShowAddNewContent, setIsShowAddNewContent] = useState(false);
    const [addingNewContent, setAddingNewContent] = useState(false);
    const [progress, setProgress] = useState(0);
    const [castLength, setCastLength] = useState(1);
    const [isDoneActors, setIsDoneActors] = useState(false);

    const [newContentTitle, setNewContentTitle] = useState("");
    const [newContentType, setNewContentType] = useState("Movie");
    const [newContentStatus, setNewContentStatus] = useState("Draft");
    const [newContentDescription, setNewContentDescription] = useState("");
    const [newContentDate, setNewContentDate] = useState("");
    const [newContentRating, setNewContentRating] = useState(0);
    const [url, setUrl] = useState("");
    const [directorName, setDirectorName] = useState("");
    const [cast, setCast] = useState([]);
    const [language, setLanguage] = useState("English");
    const [ageRating, setAgeRating] = useState("PG");
    const [duration, setDuration] = useState(0);

    const getSStatusColors = (status) => {
        if (status === "scheduled") return "bg-blue-600"
        else if (status === "draft") return "bg-gray-600"

        return "bg-green-600"
    }

    function handleNext() {
        if(!newContentTitle || !newContentDate || !newContentRating || !newContentType || !newContentStatus || !newContentDescription || !url) {
            return alert("Please fill in all fields");
        }
        setProgress(prevState => prevState + 1);
    }

    function AddNewActor() {
        setCastLength(prevState => prevState + 1);
    }

    function DoneActors() {
        if(!cast.length) {
            return alert("Please enter an actor/actress");
        }

        setIsDoneActors(true);
    }

    function addContent() {
        console.log("duration state:", duration);
        if(!directorName || !language || !ageRating || !duration || Number.isNaN(duration)) {
            return alert("Please fill in all fields");
        }
    }

    return (
        <div className="flex flex-col justify-start items-start bg-black w-[1230px] h-[660px] fixed top-[80px] left-[300px] overflow-x-hidden overflow-y-auto text-white border border-gray-200 px-10 gap-6 scroll-hide">
            <div className="flex justify-between items-center w-full pt-8 gap-4">
                <div className="flex flex-col items-start justify-between">
                    <h2 className="text-white font-bold text-[30px]">Content Library</h2>
                    <p className="text-gray-500">Manage movies and TV shows</p>
                </div>
                <button onClick={() => setIsShowAddNewContent(true)} className="flex bg-purple-600 p-[10px] rounded-[10px] hover:bg-purple-700 transition-all duration-250"><Plus/> Add Content</button>
            </div>

            <div className="grid grid-cols-4 gap-4 w-full">
                {content.map((item, index) => (
                    <div key={index} className="group flex flex-col items-start justify-center relative bg-gray-400/15 border border-gray-400/50 rounded-[20px] hover:border hover:border-purple-400 transition-all duration-250">
                        <div className="flex items-center justify-center w-full relative">
                            <span className={`${getSStatusColors(item.status)} absolute  px-2 py-1 rounded-[12px] text-[14px] font-bold top-[20px] left-[20px]`}>{item.status}</span>
                            
                            <div className="w-fit h-fit">
                                <img src={(item.images)[0]} alt={item.title} className="w-[400px] h-[150px] rounded-t-[20px]" />
                            </div>

                            <div className="flex items-center justify-center w-full absolute gap-2 bottom-[10px] right-[60px] opacity-0 group-hover:opacity-100 transition-all duration-400">
                                <span className="bg-gray-600/50 p-2 rounded-[10px] hover:bg-gray-600/80"><Play className="w-[18px] h-[18px]"/></span>
                                <span className="bg-gray-600/50 p-2 rounded-[10px] hover:bg-gray-600/80"><SquarePen className="w-[18px] h-[18px]"/></span>
                                <span className="bg-gray-600/50 p-2 rounded-[10px] hover:bg-gray-600/80"><Trash className="w-[18px] h-[18px]"/></span>
                            </div>
                        </div>

                        <div className="flex flex-col items-start justify-center w-full p-4 gap-4">
                            <div>
                                <h2 className="font-bold text-[14px]">{item.title}</h2>
                                <p className="text-[12px] text-gray-400">{item.type}</p>
                            </div>

                            <div className="flex items-center justify-between w-full">
                                <div className="flex items-center justify-start gap-1">
                                    <Eye className="w-4 h-4 text-gray-400"/>
                                    <p className="text-gray-400 text-[12px]">{item.rating.count}</p>
                                </div>

                                <div className="flex items-center justify-end gap-2">
                                    <Star className="w-4 h-4 text-yellow-400"/>
                                    <p className="text-yellow-400 text-[12px]">{(item.rating.average).toFixed(1)}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {isShowAddNewContent &&

                <div className="fixed top-0 left-0 backdrop-blur-[1px] bg-black/60 w-screen h-screen flex justify-center items-center">
                    <div className="flex flex-col bg-[#111] w-fit min-w-[700px] h-[670px] rounded-[20px] border border-gray-600/50 overflow-y-auto">
                        <div className="flex justify-between items-center w-full p-6 px-7 border-b border-b-gray-400">
                            <h2 className="text-white font-bold text-[25px]">
                                Add New Content
                            </h2>

                            <X onClick={() => setIsShowAddNewContent(false)} className="w-[20px] h-[20px] cursor-pointer" />
                        </div>

                        {progress === 0 ?
                        <div className="flex flex-col justify-between items-start w-full p-6 border-b border-b-gray-400 gap-6">
                            <div className="flex flex-col justify-center items-start w-full gap-2">
                                <label htmlFor="title">Title</label>
                                <input onChange={(e) => setNewContentTitle(e.target.value)} placeholder="Enter content title" type="text" className="bg-gray-600/10 w-full outline-0 px-4 py-2 rounded-[10px] border border-gray-400/20 text-white text-[14px focus:border-purple-500"/>
                            </div>

                            <div className="flex justify-between items-center w-full gap-2">
                                <div className="flex flex-col justify-center items-start w-full gap-2">
                                    <label htmlFor="type">Type</label>
                                    <select onChange={(e) => setNewContentType(e.target.value)} name="type" id="type" className="bg-gray-600/10 w-full outline-0 px-4 py-3 rounded-[10px] border border-gray-400/20 text-white text-[14px] focus:border-purple-500">
                                        <option value="Movie">Movie</option>
                                        <option value="TV Show">TV Show</option>
                                    </select>
                                </div>

                                <div className="flex flex-col justify-center items-start w-full gap-2">
                                    <label htmlFor="status">Status</label>
                                    <select onChange={(e) => setNewContentStatus(e.target.value)} name="status" id="status" className="bg-gray-600/10 w-full outline-0 px-4 py-3 rounded-[10px] border border-gray-400/20 text-white text-[14px] focus:border-purple-500">
                                        <option value="Draft">Draft</option>
                                        <option value="Schedule">Schedule</option>
                                        <option value="Published">Published</option>
                                    </select>
                                </div>
                            </div>

                            <div className="flex flex-col justify-center items-start w-full gap-2">
                                <label htmlFor="description">Description</label>
                                <textarea onChange={(e) => setNewContentDescription(e.target.value)} name="description" id="" cols="30" rows="4" placeholder={"Enter description"} className="bg-gray-600/10 w-full outline-0 px-4 py-2 rounded-[10px] border border-gray-400/20 text-white text-[14px] focus:border-purple-500"></textarea>
                            </div>

                            <div className="flex justify-between items-center w-full gap-2">
                                <div className="flex flex-col justify-center items-start w-full gap-2">
                                    <label htmlFor="date">Date Released</label>
                                    <input onChange={(e) => setNewContentDate(e.target.value)} type={"text"} placeholder={"2025-25-01"} className="bg-gray-600/10 w-full outline-0 px-4 py-3 rounded-[10px] border border-gray-400/20 text-white text-[14px] focus:border-purple-500"/>
                                </div>

                                <div className="flex flex-col justify-center items-start w-full gap-2">
                                    <label htmlFor="rating">Rating</label>
                                    <input onChange={(e) => setNewContentRating(e.target.value)} type={"text"} placeholder={"8.5"} className="bg-gray-600/10 w-full outline-0 px-4 py-3 rounded-[10px] border border-gray-400/20 text-white text-[14px] focus:border-purple-500"/>
                                </div>
                            </div>

                            <div className="flex flex-col justify-center items-start w-full gap-2">
                                <label htmlFor="url">Thumbnail URL</label>
                                <input onChange={(e) => setUrl(e.target.value)} placeholder="photo-1234567890" type="text" className="bg-gray-600/10 w-full outline-0 px-4 py-2 rounded-[10px] border border-gray-400/20 text-white text-[14px focus:border-purple-500"/>
                            </div>
                        </div>
                            :
                            <div className="flex flex-col justify-between items-start w-full p-6 border-b border-b-gray-400 gap-6">
                                <div className="flex flex-col justify-center items-start w-full gap-2">
                                    <label htmlFor="director">Director</label>
                                    <input onChange={(e) => setDirectorName(e.target.value)} placeholder="Enter the director's name" type="text" className="bg-gray-600/10 w-full outline-0 px-4 py-2 rounded-[10px] border border-gray-400/20 text-white text-[14px focus:border-purple-500"/>
                                </div>

                                {[...Array(castLength).keys()].map((item, index) => (
                                    <div key={index} className="flex flex-col justify-center items-start w-full gap-2">
                                        <label htmlFor="actor">Actor no: {index+1}</label>
                                        <input value={cast[index] || ""}   onChange={(e) => {
                                            const updatedCast = [...cast];
                                            updatedCast[index] = e.target.value;
                                            setCast(updatedCast);
                                        }} placeholder="Enter the actor's name" type="text" className="bg-gray-600/10 w-full outline-0 px-4 py-2 rounded-[10px] border border-gray-400/20 text-white text-[14px focus:border-purple-500"/>
                                    </div>
                                ))}
                                {!isDoneActors &&
                                    <div className="flex justify-center items-start w-full gap-2">
                                        <button onClick={AddNewActor} className="flex justify-center items-center p-2 bg-blue-600 w-full gap-2 rounded-[10px]"><Plus/> Add actor</button>
                                        <button onClick={DoneActors} className="flex justify-center items-center p-2 bg-purple-600 w-full gap-2 rounded-[10px]">Done <Check/></button>
                                    </div>
                                }

                                {isDoneActors &&
                                    <div className="w-full">
                                        <div className="flex justify-between items-center w-full gap-2">
                                            <div className="flex flex-col justify-center items-start w-full gap-2">
                                                <label htmlFor="language">Language</label>
                                                <input onChange={(e) => setLanguage(e.target.value)} placeholder="Enter the language" type="text" className="bg-gray-600/10 w-full outline-0 px-4 py-2 rounded-[10px] border border-gray-400/20 text-white text-[14px focus:border-purple-500"/>
                                            </div>

                                            <div className="flex flex-col justify-center items-start w-full gap-2">
                                                <label htmlFor="age rating">Age Rating</label>
                                                <input onChange={(e) => setAgeRating(e.target.value)} type={"text"} placeholder={"16+"} className="bg-gray-600/10 w-full outline-0 px-4 py-3 rounded-[10px] border border-gray-400/20 text-white text-[14px] focus:border-purple-500"/>
                                            </div>
                                        </div>

                                        <div className="flex flex-col justify-center items-start w-full gap-2">
                                            <label htmlFor="duration">Duration</label>
                                            <input onChange={(e) => setDuration(Number(e.target.value))} placeholder="120" type="text" className="bg-gray-600/10 w-full outline-0 px-4 py-2 rounded-[10px] border border-gray-400/20 text-white text-[14px focus:border-purple-500"/>
                                        </div>
                                    </div>
                                }
                            </div>
                        }

                        <div className="flex justify-end items-center w-full p-6 gap-3">
                            <button onClick={() => setIsShowAddNewContent(false)} className="flex justify-center items-center w-[12%] text-[16px] bg-gray-600/10 px-4 py-2 rounded-[10px] border border-gray-400/20 text-white font-semibold hover:bg-gray-400/10">Cancel</button>
                            {addingNewContent ?
                                <button className="flex justify-center items-center w-[20%] text-[16px] bg-purple-600 px-4 py-2 rounded-[10px] border border-gray-400/20 text-white font-semibold hover:bg-purple-600/90 animate-pulse">Adding...</button>
                                :
                                <button onClick={progress === 0 ? handleNext : addContent}  className="flex justify-center items-center w-[20%] text-[16px] bg-purple-600 px-4 py-2 rounded-[10px] border border-gray-400/20 text-white font-semibold hover:bg-purple-600/90">
                                    {progress === 0 ? <span className="flex gap-2">Next<ArrowRight/></span> : "Add Content"}
                                </button>
                            }
                        </div>
                    </div>
                </div>
            }
        </div>
    )
}