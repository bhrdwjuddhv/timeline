import {
    useState,
} from "react";

import {
    Link,
    Navigate,
} from "react-router-dom";

import {
    useDispatch,
    useSelector,
} from "react-redux";

import {
    useForm,
} from "react-hook-form";

import {
    login as authLogin,
} from "@/store/AuthSlice.js";

import {
    setCalendars,
} from "@/store/calendarSlice.js";

import {
    setTasks,
} from "@/store/taskSlice.js";

import authService from "@/appwrite/auth.js";

import {
    bootstrapUserData,
} from "@/shared/utils/cloudBootstrap.js";

import { Button, Input } from "@/shared/components/index.js";
import SkyScene from "@/shared/components/SkyScene.jsx";
import { AuthCard, FieldError } from "@/features/auth/authParts.jsx";

/*
Read from localStorage only as a fallback when
Appwrite is unreachable at login time.
*/
function readCached(key) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

function Login() {

    /*
    =========================================
    ALL HOOKS MUST BE DECLARED FIRST
    (before any conditional returns)
    =========================================
    */

    const dispatch = useDispatch();

    const authStatus = useSelector(
        (state) => state.auth.status
    );

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    /*
    =========================================
    ALREADY AUTHENTICATED GUARD

    If the user visits /login while already
    logged in, redirect immediately.

    This fires only when authStatus was ALREADY
    true on mount (e.g. App.jsx bootstrap ran).
    During the login handler, auth state is
    updated AFTER bootstrap completes, so this
    fires with data already in the store.
    =========================================
    */

    if (authStatus) {
        return <Navigate to="/dashboard" replace />;
    }

    /*
    =========================================
    EMAIL LOGIN

    Critical order:
      1. Authenticate with Appwrite
      2. Get user object
      3. Hydrate Redux from Appwrite FIRST
         (bootstrapUserData) — data exists in
         the store before we ever navigate
      4. Dispatch auth state last — this
         triggers the <Navigate> guard above,
         redirecting with a populated store
    =========================================
    */

    const login =
        async (data) => {

            setError("");
            setLoading(true);

            try {

                const session =
                    await authService.login(data);

                if (!session) {
                    throw new Error(
                        "Failed to create session"
                    );
                }

                const userData =
                    await authService.getCurrentUser();

                if (!userData) {
                    throw new Error(
                        "Unable to fetch user"
                    );
                }

                /*
                Bootstrap Appwrite data into Redux
                BEFORE updating auth state so the
                calendar gallery has data ready the
                moment it first renders.
                */
                try {
                    await bootstrapUserData(userData.$id);
                } catch (bootstrapError) {
                    console.warn(
                        "Appwrite bootstrap failed — using local cache:",
                        bootstrapError
                    );
                    dispatch(
                        setCalendars(
                            readCached(
                                `timeline_calendars_${userData.$id}`
                            )
                        )
                    );
                    dispatch(
                        setTasks(
                            readCached(
                                `timeline_tasks_${userData.$id}`
                            )
                        )
                    );
                }

                /*
                Auth dispatch is intentionally last.
                Setting authStatus = true triggers a
                re-render; <Navigate> fires with a
                fully-hydrated Redux store.
                */
                dispatch(authLogin(userData));

            } catch (err) {

                console.log("LOGIN ERROR:", err);

                setError(
                    err.message || "Login failed"
                );

            } finally {

                setLoading(false);
            }
        };

    /*
    =========================================
    GOOGLE LOGIN
    =========================================
    */

    const handleGoogleLogin =
        async () => {

            try {

                await authService.loginWithGoogle();

            } catch (error) {

                console.log(error);

                setError("Google login failed");
            }
        };

    return (
        <SkyScene>
            <AuthCard
                title="Welcome back"
                text="Log in to pick up where you left off."
                error={error}
                onGoogle={handleGoogleLogin}
            >
                <form onSubmit={handleSubmit(login)} className="space-y-5">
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
                            autoComplete="current-password"
                            {...register("password", {
                                required: "Password is required",
                            })}
                        />
                        <FieldError error={errors.password} />
                    </div>

                    <Button type="submit" disabled={loading} className="w-full">
                        {loading ? "Logging in..." : "Log in"}
                    </Button>
                </form>

                <p className="mt-6 text-center text-fg/70">
                    New here?{" "}
                    <Link to="/signup" className="font-medium text-accent hover:underline">
                        Create an account
                    </Link>
                </p>
            </AuthCard>
        </SkyScene>
    );
}

export default Login;
