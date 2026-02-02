import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, ArrowLeft, Check, CircleAlert, CircleCheck } from "lucide-react"
import createUser from "../createUser.js"
import getCurrentUser from "../getCurrentUser.js";

export default function SignupForm({ setIsSignup, setIsSignIn, setIsForgetPassword, setLoginAttempts }){

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");
    const [passwordConfirm, setPasswordConfirm] = useState("");

    const [isFillNameError, setFillNameError] = useState(false);
    const [isFillPasswordError, setFillPasswordError] = useState(false);
    const [isShortPasswordError, setShortPasswordError] = useState(false);
    const [isWrongPasswordError, setWrongPasswordError] = useState(false);
    const [isPlanError, setPlanError] = useState(false);

    const [genre, setGenre] = useState([]);
    const [plan, setPlan] = useState({});

    const [progress, setProgress] = useState(1);
    const completedPercentage = Number(((progress / 3)*100).toFixed(0));
    const navigate = useNavigate();

    const [isLoading, setIsLoading] = useState(false);
    const [registered, setRegistered] = useState(false);
    const [isInvalidEmail, setIsInvalidEmail] = useState(false);
    const [isEmailUsed, setIsEmailUsed] = useState(false);

    const genres = ["Action", "Comedy", "Drama", "Thriller", "Sci-Fi", "Romance"];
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

    const AddGenre = (gnr) => {
        if (genre.includes(gnr)) {
            setGenre(prev => prev.filter(pre => pre !== gnr));
            return;
        }

        setGenre(prev => [...prev, gnr]);
    };

    const AddPlan = (pln) => {
        setPlan(pln)
    }

    //helper to see if and which plan was selected
    const isPlanSelected = (pln) => {
        return plan && plan.name === pln.name;
    }

    const clearFields = () => {
        setName("");
        setEmail("");
        setPassword("");
        setPasswordConfirm("");
        setGenre([]);
        setPlan({});
    }

    const handleNameNext = (e) => {
        e.preventDefault();
        setName(name.trim());
        setEmail(email.trim());

        if(!name || !email) {
            setFillNameError(true);

            setTimeout(() => {
                setFillNameError(false);
            }, 5000);

            return;
        }
        else if (!isValidEmail(email)) {
            setIsInvalidEmail(true);

            setTimeout(() => {
                setIsInvalidEmail(false);
            }, 5000);

            return;
        }

        setProgress(prev => prev + 1);
    }

    const handlePasswordNext = (e) => {
        e.preventDefault();

        if(!password || !passwordConfirm) {
            setFillPasswordError(true);

            setTimeout(() => {
                setFillPasswordError(false);
            }, 5000);
            return;
        }
        else if (password !== passwordConfirm) {
            setWrongPasswordError(true);

            setTimeout(() => {
                setWrongPasswordError(false);
            }, 5000);
            return;
        }
        else if (password.length < 8) {
            setShortPasswordError(true);

            setTimeout(() => {
                setShortPasswordError(false);
            }, 5000);
            return;
        }

        setProgress(prev => prev + 1);
    }

    const createAccount = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setRegistered(false);
        setLoginAttempts(prev => prev + 1);

        const startTime = Date.now();
        const minLoadingTime = 3500;

        if (genre.length <= 0 || Object.values(plan).length <= 0) {
            setPlanError(true);
            setTimeout(() => setPlanError(false), 5000);
            setIsLoading(false);
            return;
        }

        const user = { name, email, password, plan, favouriteGenres: genre };

        try {
            await createUser(user);

            const deltaTime = Date.now() - startTime;
            const remainingTime = minLoadingTime - deltaTime;

            setTimeout(() => {
                setIsLoading(false);
                setRegistered(true);
            }, remainingTime > 0 ? remainingTime : 0);

            const { data } = await getCurrentUser();
            const isAdmin = data.user.isAdmin;

            isAdmin ? navigate("/AdminDashboard") : navigate("/userDashboard");

            setTimeout(() => {
                clearFields();
            }, 3100);

            setTimeout(() => {
                setRegistered(false);
                setProgress(1);
            }, 4000);

        } catch (err) {
            setIsLoading(false);

            setIsEmailUsed(true);

            setTimeout(() => {
                setIsEmailUsed(false);
            }, 5000);
        }
    };



    const signIn = () => {
        setIsForgetPassword(false);
        setIsSignIn(true);
        setIsSignup(false);
    }

    const isValidEmail = (email) => {
        const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return regex.test(email);
    }

    return (
        <div className="w-6/10 h-full bg-white flex flex-col justify-center items-center gap-3 pb-0 px-20 pt-25 overflow-auto large-signup-container"
             style={{paddingBottom: progress === 3 ? "20px" : "0", paddingTop: progress === 3 ? "150px" : "100px"}}
        >

            <div className="flex flex-col justify-center items-start gap-4 w-full">
                <h2 className="text-black text-4xl font-bold">Start Streaming Today</h2>
                <p className="text-gray-700">Join millions of viewers worldwide</p>
            </div>

            <div className="flex flex-col justify-center items-start gap-2 w-full">
                <div className="flex justify-between items-center gap-4 w-full">
                    <span>Step {progress} of 3</span>
                    <span>{completedPercentage}%</span>
                </div>

                <div className="bg-gray-400 w-full h-2 relative rounded-4xl">
                    <div className="absolute left-0 top-0 h-2 rounded-4xl bg-black transition-all duration-500" style={{width: `${completedPercentage}%`}}></div>
                </div>
            </div>

            <div className="alt-methods flex flex-col justify-center items-center gap-3 w-full mt-6" style={{display: progress === 1 ? "flex" : "none"}} >
                <div className="cursor-pointer transition-all duration-250 flex justify-center items-center gap-4 w-full min-w-full border border-gray-200 rounded-lg px-4 py-2 hover:bg-gray-100">
                    <i className="fa-brands fa-google"></i>
                    <p className="font-semibold">Continue with google</p>
                </div>

                <div className="cursor-pointer transition-all duration-300 flex justify-center items-center gap-4 w-full min-w-full border border-gray-200 rounded-lg px-4 py-2 hover:bg-gray-100">
                    <i className="fa-brands fa-apple"></i>
                    <p className="font-semibold">Continue with Apple</p>
                </div>

                <div className="flex items-center mt-2">
                    <div className="flex-grow border-t border-gray-300 w-30 h-1 text-divider"></div>
                    <span className="px-3 text-gray-600 whitespace-nowrap">Or continue with email</span>
                    <div className="flex-grow border-t border-gray-300 w-30 h-1 text-divider"></div>
                </div>

            </div>

            <form className="w-full relative" noValidate={true}>
                <div style={{display: progress === 1 ?  "flex" : "none"}} className="nameField flex flex-col justify-center items-center gap-4 w-full">
                    <div className="flex flex-col justify-center items-start gap-1 w-full">
                        <label htmlFor="name" className="font-semibold">Full Name</label>
                        <input value={name} onChange={(e) => {
                            setName(e.target.value);
                        }} type="text" placeholder={"John Doe"} className="border-0 outline-0 bg-gray-100 w-full py-2 px-4 rounded-lg focus:border border-black"/>
                    </div>

                    <div className="flex flex-col justify-center items-start gap-1 w-full">
                        <label htmlFor="email" className="font-semibold">Email Address</label>
                        <input value={email} onChange={(e) => {
                            setEmail(e.target.value);
                        }} type="email" placeholder={"John@example.com"} className="border-0 outline-0 bg-gray-100 w-full py-2 px-4 rounded-lg focus:border border-black"/>
                    </div>

                    <div className="buttons w-full mt-2">
                        <button onClick={handleNameNext} className="flex justify-center items-center gap-6 bg-black text-white w-full px-3 py-2 rounded-lg cursor-pointer hover:bg-black/90">Next <ArrowRight width={"18px"} height={"18px"}/></button>
                    </div>
                </div>

                <div className="passwordField flex flex-col justify-center items-center gap-4 w-full mt-4" style={{display: progress === 2 ? "flex" : "none"}}>
                    <div className="flex flex-col justify-center items-start gap-1 w-full">
                        <label htmlFor="password" className="font-semibold">Password</label>
                        <input value={password} onChange={(e) => {
                            setPassword(e.target.value);
                        }} type="password" placeholder={"••••••••"} className="border-0 outline-0 bg-gray-100 w-full py-2 px-4 rounded-lg focus:border border-black"/>
                        <span className="text-xs text-gray-600 mt-1">Must be at least 8 characters</span>
                    </div>

                    <div className="flex flex-col justify-center items-start gap-1 w-full">
                        <label htmlFor="confirmPassword" className="font-semibold">Confirm Password</label>
                        <input value={passwordConfirm} onChange={(e) => {
                            setPasswordConfirm(e.target.value);
                        }} type="password" placeholder={"••••••••"} className="border-0 outline-0 bg-gray-100 w-full py-2 px-4 rounded-lg focus:border border-black"/>
                    </div>

                    <div className="buttons flex justify-between items-center gap-4 w-full mt-2">
                        <button onClick={(e) => {
                            e.preventDefault();
                            setProgress(prev => prev - 1);
                        }} className="flex justify-center items-center gap-6  text-black w-full border  border-gray-400 rounded-lg px-3 py-2 hover:bg-gray-100 cursor-pointer"><ArrowLeft width={"18px"} height={"18px"}/> Back</button>
                        <button onClick={handlePasswordNext} className="flex justify-center items-center gap-6 bg-black text-white w-full px-3 py-2 rounded-lg cursor-pointer hover:bg-black/90">Next <ArrowRight width={"18px"} height={"18px"}/></button>
                    </div>
                </div>

                <div className="w-full flex flex-col justify-center items-start mt-4" style={{display: progress === 3 ? "flex" : "none"}}>
                    <h2 className="font-semibold">Favourite genres (select at least one)</h2>

                    <div className="grid grid-cols-2 gap-4 w-full mt-4">
                        {genres.map((gnr, i) => (
                            <span key={i} onClick={() => AddGenre(gnr)} className={`${genre.includes(gnr)? "bg-black text-white hover:bg-black/90" : "border bg-white text-black hover:bg-gray-100"} border-gray-400 rounded-lg px-3 py-2  cursor-pointer`}>{gnr}</span>
                        ))}
                    </div>

                    <div className="flex flex-col justify-center items-start w-full">
                        {plans.map((pln, i) => (
                            <div onClick={() => {
                                AddPlan(pln)
                            }
                            } key={i} className={`flex justify-between items-start gap-4 w-full mt-5 border-2 rounded-lg px-5 py-4 ${isPlanSelected(pln) ? "bg-blue-50 border-blue-600" : "bg-white border-gray-200"} `}>
                                <div className="flex flex-col justify-center items-start gap-2 w-full">
                                    <h3 className="text-base font-semibold">{pln.name}</h3>
                                    <p className="text-base text-gray-500">{pln.quality}</p>
                                </div>

                                <div>
                                    <h2 className="text-[18px] font-semibold">{`R${pln.price}`}</h2>
                                </div>
                            </div>
                        ))}
                    </div>

                    {
                        registered ?
                            (
                                <div className="flex justify-center items-center w-full mt-6"><CircleCheck style={{boxShadow: "0px 0px 50px #00ff00", borderRadius: "50%"}} color="#00b800" width={"40px"} height={"40px"}/></div>
                            )
                            :
                            (
                                <div className="buttons flex justify-between items-center gap-4 w-full mt-6">
                                    <button onClick={(e) => {
                                        e.preventDefault();
                                        setProgress(prev => prev - 1);
                                    }} className="flex justify-center items-center gap-6  text-black w-full border  border-gray-400 rounded-lg px-3 py-2 hover:bg-gray-100 cursor-pointer"><ArrowLeft width={"18px"} height={"18px"}/> Back</button>
                                    <button onClick={createAccount} disabled={isLoading} className={`flex justify-center items-center gap-2 bg-black text-white w-full px-3 py-2 rounded-lg cursor-pointer hover:bg-black/90 whitespace-nowrap transition-all duration-200${isLoading ? "opacity-80 cursor-not-allowed" : ""}`}>
                                        {isLoading ? (
                                            <>
                                                <div className="bg-black w-[20px] h-[20px] rounded-[50%] border-t-2 border-t-white animate-spin"></div>
                                                <span className="animate-pulse">Creating...</span>
                                            </>
                                        ) : (
                                            <>
                                                <span>Create Account</span>
                                                <Check width={18} height={18} />
                                            </>
                                        )}
                                    </button>

                                </div>
                            )
                    }
                </div>

                <div className="signIn w-full flex justify-center items-center mt-5">
                    <p onClick={signIn} className="text-gray-500 text-sm">Already have an account? <span className="text-blue-700 font-semibold cursor-pointer text-sm">Sign in</span></p>
                </div>

                {/*nameField error*/}
                <div  className={`flex justify-start items-center bg-white w-full shadow-lg p-4 rounded-[4px] gap-3 transition-all duration-300 overflow-hidden absolute ${isFillNameError ? "opacity-100 bottom-[20px] h-10" : "opacity-0 bottom-0 h-0 pointer-events-none"}`}>
                    <CircleAlert width={"20px"} height={"20px"} />
                    <p>Please fill in all fields</p>
                </div>

                <div className={`flex justify-start items-center bg-white w-full shadow-lg p-4 rounded-[4px] gap-3 transition-all duration-500 overflow-hidden absolute ${isInvalidEmail ? "opacity-100 bottom-[20px] h-10" : "opacity-0 bottom-0 h-0 pointer-events-none"}`}>
                    <CircleAlert width={"20px"} height={"20px"} />
                    <p>Please enter a valid email</p>
                </div>

                <div className={`flex justify-start items-center bg-white w-full shadow-lg p-4 rounded-[4px] gap-3 transition-all duration-500 overflow-hidden absolute ${isEmailUsed ? "opacity-100 bottom-[20px] h-10" : "opacity-0 bottom-0 h-0 pointer-events-none"}`}>
                    <CircleAlert width={"20px"} height={"20px"} />
                    <p>email already in use</p>
                </div>


                {/*passwordField errors*/}
                <div className={`flex justify-start items-center bg-white w-full shadow-lg p-4 rounded-[4px] gap-3 transition-all duration-300 overflow-hidden absolute ${isFillPasswordError ? "opacity-100 bottom-[20px] h-10" : "opacity-0 bottom-0 h-0 pointer-events-none"}`}>
                    <CircleAlert width={"20px"} height={"20px"} />
                    <p>Please fill in all fields</p>
                </div>

                <div className={`flex justify-start items-center bg-white w-full shadow-lg p-4 rounded-[4px] gap-3 transition-all duration-500 overflow-hidden absolute ${isShortPasswordError ? "opacity-100 bottom-[20px] h-10" : "opacity-0 bottom-0 h-0 pointer-events-none"}`}>
                    <CircleAlert width={"20px"} height={"20px"} />
                    <p>Password must be at least 8 characters</p>
                </div>

                <div className={`flex justify-start items-center bg-white w-full shadow-lg p-4 rounded-[4px] gap-3 transition-all duration-500 overflow-hidden absolute ${isWrongPasswordError ? "opacity-100 bottom-[20px] h-10" : "opacity-0 bottom-0 h-0 pointer-events-none"}`}>
                    <CircleAlert width={"20px"} height={"20px"} />
                    <p>Password do not match</p>
                </div>

                {/*planField error*/}
                <div className={`flex justify-start items-center bg-white w-full shadow-lg p-4 rounded-[4px] gap-3 transition-all duration-500 overflow-hidden absolute ${isPlanError ? "opacity-100 bottom-[20px] h-10" : "opacity-0 bottom-0 h-0 pointer-events-none"}`}>
                    <CircleAlert width={"20px"} height={"20px"} />
                    <p>Please fill in all fields</p>
                </div>


            </form>
        </div>
    )
}