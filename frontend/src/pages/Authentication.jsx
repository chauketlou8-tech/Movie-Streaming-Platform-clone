import AuthenticationCarousel from "../components/AuthenticationCarousel.jsx";
import SignupForm from "../components/SignupForm.jsx";
import SignInForm from "../components/SigninForm.jsx";
import ForgotPasswordForm from "../components/ForgotPasswordForm.jsx";
import { useState } from "react";

export default function Authentication({ setLoginAttempts }) {

    const [isSignup, setIsSignup] = useState(true);
    const [isSignIn, setIsSignIn] = useState(false);
    const [isForgetPassword, setIsForgetPassword] = useState(false);

    const returnPage = () => {
        if(isForgetPassword) return <ForgotPasswordForm setIsSignup={setIsSignup} setIsSignIn={setIsSignIn} setIsForgetPassword={setIsForgetPassword} />;
        else if(isSignIn) return <SignInForm setIsSignup={setIsSignup} setIsSignIn={setIsSignIn} setIsForgetPassword={setIsForgetPassword} setLoginAttempts={setLoginAttempts}/>;
        return <SignupForm setIsSignup={setIsSignup} setIsSignIn={setIsSignIn} setIsForgetPassword={setIsForgetPassword} setLoginAttempts={setLoginAttempts}/>;
    }

    return (
        <div className="flex justify-center items-center w-full h-screen overflow-hidden">
            <AuthenticationCarousel/>
            {returnPage()}
        </div>
    )
}