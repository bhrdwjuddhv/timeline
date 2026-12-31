import {
    Routes,
    Route,
    Navigate,
} from "react-router-dom";

/* PAGES */
import AuthCallbackPage from "@/app/authCallbackPage.jsx";

import LandingPage from "../landingPage.jsx";

import Dashboard from "../dashboard.jsx";

import PersonalCalendarPage from "../personalCalendarPage.jsx";

import DailyCalendarPage from "../dailyCalendarPage.jsx";

import WeeklyCalendarPage from "../weeklyCalendarPage.jsx";

import CalendarsGalleryPage from "../calendarsGalleryPage.jsx";

import BrandCalendarPage from "../brandCalendarPage.jsx";

import Login from "@/app/loginPage.jsx";

import Signup from "@/app/signupPage.jsx";

import TermsPage from "@/app/termsPage.jsx";

import PrivacyPage from "@/app/privacyPage.jsx";

/* AUTH LAYOUT */
import Protected from "@/app/AuthLayout.jsx";

import MobileGate from "@/shared/components/MobileGate.jsx";

/*
Until the session and calendars are restored, these routes stay blank:
the dashboard would redirect to /login, and its orphan cleanup could
discard cached tasks. Public pages render straight away.
The custom loading screen goes here.
*/
const pending = <div className="min-h-screen bg-canvas" />;

export default function AppRoutes({ ready }) {

    return (

        <Routes>

            {/* ========================================= */}
            {/* LANDING */}
            {/* ========================================= */}

            <Route
                path="/"

                element={
                    <LandingPage />
                }
            />

            {/* ========================================= */}
            {/* PUBLIC ONLY */}
            {/* ========================================= */}

            {/* LOGIN */}
            <Route
                path="/login"

                element={
                    <Protected authentication={false}>

                        <Login />

                    </Protected>
                }
            />

            {/* SIGNUP */}
            <Route
                path="/signup"

                element={
                    <Protected authentication={false}>

                        <Signup />

                    </Protected>
                }
            />

            <Route
                path="/auth/callback"

                element={
                    ready ? <AuthCallbackPage /> : pending
                }
            />

            {/* ========================================= */}
            {/* DASHBOARD */}
            {/* ========================================= */}

            <Route
                path="/dashboard"

                element={
                    ready ? (
                        <Protected authentication={true}>

                            <MobileGate>
                                <Dashboard />
                            </MobileGate>

                        </Protected>
                    ) : pending
                }
            >

                {/* DEFAULT */}
                <Route
                    index

                    element={
                        <Navigate
                            to="personal"
                            replace
                        />
                    }
                />

                {/* PERSONAL */}
                <Route
                    path="personal"

                    element={
                        <PersonalCalendarPage />
                    }
                />

                {/* GALLERY */}
                <Route
                    path="gallery"

                    element={
                        <CalendarsGalleryPage />
                    }
                />

                {/* BRAND CALENDAR */}
                <Route
                    path="calendar/:calendarId"

                    element={
                        <BrandCalendarPage />
                    }
                />

                {/* DAILY */}
                <Route
                    path="daily"

                    element={
                        <DailyCalendarPage />
                    }
                />

                {/* WEEKLY */}
                <Route
                    path="weekly"

                    element={
                        <WeeklyCalendarPage />
                    }
                />
            </Route>
            {/*Shared Calendar*/}
            <Route
                path="/shared/calendar/:calendarId"

                element={
                    <MobileGate>
                        <BrandCalendarPage readOnly />
                    </MobileGate>
                }
            />

            {/* ========================================= */}
            {/* TERMS & PRIVACY */}
            {/* ========================================= */}

            <Route path="/terms" element={<TermsPage />} />

            <Route path="/privacy" element={<PrivacyPage />} />

            {/* ========================================= */}
            {/* 404 */}
            {/* ========================================= */}

            <Route
                path="*"

                element={

                    <div
                        className="
                            min-h-screen

                            flex
                            items-center
                            justify-center

                            bg-canvas

                            text-fg

                            px-6
                        "
                    >

                        <div className="text-center">

                            {/* 404 */}
                            <div
                                className="
                                    text-8xl
                                    font-medium

                                    text-fg/40
                                    
                                    

                                    
                                    
                                "
                            >
                                404
                            </div>

                            {/* TITLE */}
                            <h1
                                className="
                                    mt-6

                                    text-3xl
                                    font-normal
                                "
                            >
                                Page not found
                            </h1>

                            {/* TEXT */}
                            <p
                                className="
                                    mt-4

                                    text-fg/60

                                    max-w-md
                                "
                            >
                                The page you’re
                                looking for doesn’t
                                exist or has been moved.
                            </p>

                            {/* BUTTON */}
                            <button

                                onClick={() =>
                                    window.location.href = "/"
                                }

                                className="
                                    mt-8

                                    px-8
                                    py-4

                                    rounded-2xl

                                    bg-fg text-canvas hover:bg-fg/85
                                    
                                    

                                    
                                    font-semibold

                                    shadow-2xl
                                    

                                    hover:scale-[1.02]

                                    transition-all
                                "
                            >
                                Back Home
                            </button>
                        </div>
                    </div>
                }
            />
        </Routes>
    );
}