import {
    useEffect,
    useState,
} from "react";

import {
    Link,
    useNavigate,
} from "react-router-dom";

import {
    useDispatch,
    useSelector,
} from "react-redux";

import {
    useForm,
} from "react-hook-form";

import authService from "../appwrite/auth.js";

import {
    login,
} from "../store/AuthSlice.js";

import { Button, Input } from "../shared/components/index.js";
import SkyScene from "@/shared/components/SkyScene.jsx";
import { AuthCard, FieldError } from "@/features/auth/authParts.jsx";

export default function SignupPage() {

    const navigate =
        useNavigate();

    const dispatch =
        useDispatch();

    const authStatus =
        useSelector(
            (state) => state.auth.status
        );

    /*
    =========================================
    REDIRECT AFTER AUTH
    =========================================
    */

    useEffect(() => {

        if (authStatus) {

            navigate(
                "/dashboard"
            );
        }

    }, [
        authStatus,
        navigate,
    ]);

    /*
    =========================================
    STATE
    =========================================
    */

    const [error, setError] =
        useState("");

    const [loading, setLoading] =
        useState(false);

    /*
    =========================================
    FORM
    =========================================
    */

    const {
        register,
        handleSubmit,
        watch,
        formState: {
            errors,
        },
    } = useForm();

    /*
    =========================================
    CREATE ACCOUNT
    =========================================
    */

    const createAccount =
        async (data) => {

            setError("");

            setLoading(true);

            try {

                /*
                =========================================
                CREATE ACCOUNT
                =========================================
                */

                await authService.createAccount({
                    name: data.name,
                    email: data.email,
                    password: data.password,
                });

                /*
                =========================================
                LOGIN AFTER SIGNUP
                =========================================
                */

                const session =
                    await authService.login({
                        email: data.email,
                        password: data.password,
                    });

                if (!session) {

                    throw new Error(
                        "Failed to create session"
                    );
                }

                /*
                =========================================
                GET USER
                =========================================
                */

                const userData =
                    await authService.getCurrentUser();

                if (!userData) {

                    throw new Error(
                        "Unable to fetch user"
                    );
                }

                /*
                =========================================
                UPDATE REDUX
                =========================================
                */

                dispatch(
                    login(userData)
                );

            } catch (error) {

                console.log(
                    "SIGNUP ERROR:",
                    error
                );

                setError(
                    error.message ||
                    "Signup failed"
                );

            } finally {

                setLoading(false);
            }
        };

    /*
    =========================================
    GOOGLE AUTH
    =========================================
    */

    const handleGoogleSignup =
        async () => {

            try {

                await authService
                    .loginWithGoogle();

            } catch (error) {

                console.log(error);

                setError(
                    "Google signup failed"
                );
            }
        };

    return (
        <SkyScene>
            <div className="flex w-full max-w-6xl flex-col items-center justify-center gap-12 lg:flex-row lg:items-start lg:justify-between lg:gap-20">
                <div className="hidden max-w-lg pt-52 lg:block">
                    <h2 className="text-6xl font-light leading-none tracking-[-0.045em] text-balance">
                        Your next month of content, on one page
                    </h2>
                    <p className="mt-6 max-w-md text-lg leading-7 text-white/85">
                        Set up a calendar for each brand or campaign, drop in your posts,
                        and share the plan with a link.
                    </p>
                </div>

                <AuthCard
                    title="Create your account"
                    text="It's free to start."
                    error={error}
                    onGoogle={handleGoogleSignup}
                >
                    <form onSubmit={handleSubmit(createAccount)} className="space-y-5">
                        <div>
                            <Input
                                label="Full name"
                                type="text"
                                autoComplete="name"
                                {...register("name", {
                                    required: "Name is required",
                                })}
                            />
                            <FieldError error={errors.name} />
                        </div>

                        <div>
                            <Input
                                label="Email"
                                type="email"
                                autoComplete="email"
                                {...register("email", {
                                    required: "Email is required",
                                    pattern: {
                                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                        message: "Enter a valid email address",
                                    },
                                })}
                            />
                            <FieldError error={errors.email} />
                        </div>

                        <div>
                            <Input
                                label="Password"
                                type="password"
                                autoComplete="new-password"
                                placeholder="At least 8 characters"
                                {...register("password", {
                                    required: "Password is required",
                                    minLength: {
                                        value: 8,
                                        message: "Use at least 8 characters",
                                    },
                                })}
                            />
                            <FieldError error={errors.password} />
                        </div>

                        <div>
                            <Input
                                label="Confirm password"
                                type="password"
                                autoComplete="new-password"
                                {...register("confirmPassword", {
                                    validate: (value) =>
                                        value === watch("password") ||
                                        "Passwords do not match",
                                })}
                            />
                            <FieldError error={errors.confirmPassword} />
                        </div>

                        <div>
                            <div className="flex items-start gap-3">
                                <input
                                    type="checkbox"
                                    id="acceptTerms"
                                    className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-accent"
                                    {...register("acceptTerms", {
                                        required:
                                            "You must accept the Terms of Use and Privacy Policy to create an account.",
                                    })}
                                />
                                <label htmlFor="acceptTerms" className="cursor-pointer text-sm leading-6 text-fg/70">
                                    I agree to the{" "}
                                    <Link to="/terms" target="_blank" rel="noreferrer" className="font-medium text-accent hover:underline">
                                        Terms of Use
                                    </Link>{" "}
                                    and{" "}
                                    <Link to="/privacy" target="_blank" rel="noreferrer" className="font-medium text-accent hover:underline">
                                        Privacy Policy
                                    </Link>
                                </label>
                            </div>
                            <FieldError error={errors.acceptTerms} />
                        </div>

                        <Button type="submit" disabled={loading} className="w-full">
                            {loading ? "Creating account..." : "Create account"}
                        </Button>
                    </form>

                    <p className="mt-6 text-center text-fg/70">
                        Already have an account?{" "}
                        <Link to="/login" className="font-medium text-accent hover:underline">
                            Log in
                        </Link>
                    </p>
                </AuthCard>
            </div>
        </SkyScene>
    );
}
