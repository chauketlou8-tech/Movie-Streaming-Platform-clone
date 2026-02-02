import {ArrowLeft, CircleAlert} from "lucide-react";
import { useState } from "react";

export default function ForgotPasswordForm({ setIsForgetPassword, setIsSignup, setIsSignIn }) {

    const [email, setEmail] = useState("");
    const [noEmailError, setNoEmailError] = useState(false);

    const SendLink = (e) => {
        e.preventDefault();

        if(!email) {
            setNoEmailError(true);

            setTimeout(()=>{
                setNoEmailError(false);
            }, 5000);

            return;
        }

        //send data to backend and send email

        setEmail("");
    }

    const backToSignIn = () => {
        setIsForgetPassword(false);
        setIsSignIn(true);
        setIsSignup(false);
    }
    return (
        <div className="w-6/10 h-full bg-white flex flex-col justify-start items-center gap-3 px-20 pt-25 overflow-auto">
            <div onClick={backToSignIn} className="flex justify-start items-center gap-3 w-full pt-32">
                <ArrowLeft cursor={"pointer"} />
                <h2 className="text-gray-700">Back to Sign In</h2>
            </div>

            <div>
                <h2 className="text-black font-bold text-[35px]">Forgot Password?</h2>
                <p className="text-gray-500">No worries! Enter your email address and we'll send you a link to reset your password.</p>
            </div>

            <form className="w-full relative">
                <div className="flex flex-col justify-center items-start gap-1 w-full">
                    <label htmlFor="email" className="font-semibold">Email Address</label>
                    <input onChange={(e) => {
                        setEmail(e.target.value);
                    }} type="email" placeholder={"John@example.com"} className="border-0 outline-0 bg-gray-100 w-full py-2 px-4 rounded-lg focus:border border-black"/>
                </div>

                <button onClick={SendLink} className="bg-black text-white mt-6 py-2 px-3 flex justify-center cursor-pointer items-center w-full outline-0 border-0 rounded-[5px]">Send Reset Link</button>

                <div className="flex justify-center items-center gap-3 w-full mt-6">
                    <p onClick={backToSignIn} className="font-extralight text-[14px] text-gray-600">Remember your password? <span  className="text-blue-700 cursor-pointer font-semibold text-[16px]">Sign in</span></p>
                </div>

                <div  className={`flex justify-start items-center bg-white w-full shadow-lg p-4 rounded-[4px] gap-3 transition-all duration-300 overflow-hidden absolute ${noEmailError ? "opacity-100 bottom-[20px] h-10" : "opacity-0 bottom-0 h-0 pointer-events-none"}`}>
                    <CircleAlert width={"20px"} height={"20px"} />
                    <p>Please enter your email address</p>
                </div>
            </form>
        </div>
    )
}