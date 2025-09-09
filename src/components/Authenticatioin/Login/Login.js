import React, { useState } from 'react';
import Logo from '../../../images/logos/logo.png';
import google from '../../../images/google/google.webp';
import { useLocation, useNavigate } from 'react-router';
import CircularProgress from '@mui/material/CircularProgress';

import { getAuth, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { app } from '../firebase.config';


const Login = () => {
    const provider = new GoogleAuthProvider();
    const navigate = useNavigate();
    const [errorAuth, setErrorAuth] = useState('')
    const [loading, setLoading] = useState(false)
    const location = useLocation();
    const from = location.state?.from?.pathname || '/';

    const handleGoogleLogin = () => {
        setLoading(true)
        const auth = getAuth(app);
        signInWithPopup(auth, provider)
            .then((result) => {

                const credential = result.user
                const token = credential.accessToken;

                localStorage.setItem('token', token);
                navigate(from, { replace: true });
                setLoading(false)
                // ...
            }).catch((error) => {
                const errorMessage = error.message;
                setErrorAuth(errorMessage)
                setLoading(false)

            });
    }

    return (
        <div className='h-dvh flex flex-col items-center justify-center gap-20'>
            <img
                onClick={() => navigate('/')}
                src={Logo}
                alt=""
                className='h-[60px] cursor-pointer'
            />
            <div className='flex flex-col gap-2 items-center border w-fit mx-auto p-3 md:p-20'>
                <strong className='mb-3'>Login With</strong>
                {
                    loading ? (
                        <>
                            <button
                                disabled
                                className="w-[100%] border px-5 py-3 rounded-full flex justify-center items-center font-medium"
                            >
                                <CircularProgress size={30} />
                            </button>
                        </>
                    ) : (
                        <>
                            <button
                                onClick={handleGoogleLogin}
                                className='border px-5 py-3 rounded-full flex w-[100%]  justify-between items-center gap-10 font-medium'
                            >
                                <img src={google} alt="" className='h-8' />
                                <p>Continue With Google</p>
                            </button>

                        </>
                    )
                }


                <p className='font-medium text-slate-500'>Only One Login Condition</p>
                {
                    errorAuth && <p className='text-red-300 font-medium'>{errorAuth}</p>
                }
            </div>
        </div>
    );
};

export default Login;