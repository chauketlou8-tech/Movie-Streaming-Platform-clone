import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {CircleAlert, CircleCheck} from "lucide-react";
import loginUser from "../loginUser.js"
import getCurrentUser from "../getCurrentUser.js";

export default function SignInForm ({ setIsSignup, setIsSignIn, setIsForgetPassword, setLoginAttempts }) {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isFillNameError, setFillNameError] = useState(false);

    const [isLoading, setIsLoading] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const [invalidEmail, setInvalidEmail] = useState(false);
    const [wrongPassword, setWrongPassword] = useState(false);

    const [somethingWrong, setSomethingWrong] = useState(false);

    const navigate = useNavigate();


    const clearFields = () => {
        setEmail("");
        setPassword("");
    }

    const login = async (e) => {
        e.preventDefault();
        setEmail(email.trim());
        setIsLoggedIn(false);
        setLoginAttempts(prev => prev + 1);

        if(!password || !email) {
            setFillNameError(true);

            setTimeout(() => {
                setFillNameError(false);
            }, 5000);

            return;
        }

        setIsLoading(true);
        const startTime = Date.now();
        const minLoadingTime = 3500;

        try{
            await loginUser(email, password);

            const deltaTime = Date.now() - startTime;
            const remainingTime = minLoadingTime - deltaTime;

            setTimeout(() => {
                setIsLoading(false);
                setIsLoggedIn(true);
            }, remainingTime > 0 ? remainingTime : 0);

            setTimeout(() => {
                clearFields();
            }, 3100);

            const { data } = await getCurrentUser();
            const isAdmin = data.user.isAdmin;

            isAdmin ? navigate("/AdminDashboard") : navigate("/userDashboard");

            setTimeout(() => {
                setIsLoggedIn(false);
            }, 4000);
        }
        catch(err){
            setIsLoading(false);

            if(err.message === "User does not exist") {
                setInvalidEmail(true);
            }
            else if(err.message === "Incorrect password") {
                setWrongPassword(true);
            }
            else {
                setSomethingWrong(true);
            }

            setTimeout(() => {
                setInvalidEmail(false);
                setWrongPassword(false);
                setSomethingWrong(false);
            }, 5000);

            return null;
        }


    }

    const signUp = () => {
        setIsForgetPassword(false);
        setIsSignIn(false);
        setIsSignup(true);
    }

    const forgotPassword = () => {
        setIsForgetPassword(true);
        setIsSignIn(false);
        setIsSignup(false);
    }

    return (
        <div className="w-6/10 h-full bg-white flex flex-col justify-start items-center gap-3 px-20 pt-25 overflow-auto large-signup-container">
            <div className="flex flex-col justify-center items-start gap-4 w-full">
                <h2 className="text-black text-4xl font-bold">Welcome Back</h2>
                <p className="text-gray-700">Sign in to continue streaming</p>
            </div>

            <div className="alt-methods flex flex-col justify-center items-center gap-3 w-full mt-6">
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

            <form className="w-full relative">
                <div className="flex flex-col justify-center items-start gap-1 w-full">
                    <label htmlFor="email" className="font-semibold">Email Address</label>
                    <input value={email} onChange={(e) => {
                        setEmail(e.target.value);
                    }} type="email" placeholder={"John@example.com"} className="border-0 outline-0 bg-gray-100 w-full py-2 px-4 rounded-lg focus:border border-black"/>
                </div>

                <div className="flex flex-col justify-center items-start gap-1 w-full">
                    <label htmlFor="password" className="font-semibold">Password</label>
                    <input value={password} onChange={(e) => {
                        setPassword(e.target.value);
                    }} type="password" placeholder={"••••••••"} className="border-0 outline-0 bg-gray-100 w-full py-2 px-4 rounded-lg focus:border border-black"/>
                </div>

                <div className="flex justify-between items-center gap-3 w-full my-3">
                    <div className="flex items-center gap-3">
                        <input type="checkbox" className="cursor-pointer"/>
                        <span className="text-black font-semibold">Remember me</span>
                    </div>

                    <div>
                        <span onClick={forgotPassword} className="text-blue-700 font-semibold cursor-pointer">Forgot password?</span>
                    </div>
                </div>

                {
                    isLoggedIn ?         (
                        <div className="flex justify-center items-center w-full mt-6"><CircleCheck style={{boxShadow: "0px 0px 50px #00ff00", borderRadius: "50%"}} color="#00b800" width={"40px"} height={"40px"}/></div>
                    ) :
                        <button
                            onClick={login}
                            className="bg-black text-white mt-6 py-2 px-3 flex justify-center cursor-pointer items-center w-full outline-0 border-0 rounded-[5px] gap-4"
                        >
                            {isLoading ?
                                (
                                    <>
                                        <div className="bg-black w-[20px] h-[20px] rounded-[50%] ml-2 border-t-2 border-t-white animate-spin"></div>
                                        <span className="animate-pulse mr-4 pr-2">Logging in...</span>
                                    </>
                                )
                                :
                                (
                                    <span>Sign In</span>
                                )}
                        </button>
                }

                {/*Errors*/}
                <div className="flex justify-center items-center gap-3 w-full mt-6">
                    <p className="font-extralight text-[14px] text-gray-600">Don't have an account? <span onClick={signUp} className="text-blue-700 cursor-pointer font-semibold text-[16px]">Sign up</span></p>
                </div>

                <div  className={`flex justify-start items-center bg-white w-full shadow-lg p-4 rounded-[4px] gap-3 transition-all duration-300 overflow-hidden absolute ${isFillNameError ? "opacity-100 bottom-[20px] h-10" : "opacity-0 bottom-0 h-0 pointer-events-none"}`}>
                    <CircleAlert width={"20px"} height={"20px"} />
                    <p>Please fill in all fields</p>
                </div>

                <div  className={`flex justify-start items-center bg-white w-full shadow-lg p-4 rounded-[4px] gap-3 transition-all duration-300 overflow-hidden absolute ${invalidEmail ? "opacity-100 bottom-[20px] h-10" : "opacity-0 bottom-0 h-0 pointer-events-none"}`}>
                    <CircleAlert width={"20px"} height={"20px"} />
                    <p>Invalid email</p>
                </div>

                <div  className={`flex justify-start items-center bg-white w-full shadow-lg p-4 rounded-[4px] gap-3 transition-all duration-300 overflow-hidden absolute ${wrongPassword ? "opacity-100 bottom-[20px] h-10" : "opacity-0 bottom-0 h-0 pointer-events-none"}`}>
                    <CircleAlert width={"20px"} height={"20px"} />
                    <p>Incorrect password</p>
                </div>

                <div  className={`flex justify-start items-center bg-white w-full shadow-lg p-4 rounded-[4px] gap-3 transition-all duration-300 overflow-hidden absolute ${somethingWrong ? "opacity-100 bottom-[20px] h-10" : "opacity-0 bottom-0 h-0 pointer-events-none"}`}>
                    <CircleAlert width={"20px"} height={"20px"} />
                    <p>Something went wrong, please try again</p>
                </div>
            </form>
        </div>
    )
}