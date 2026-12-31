import { BrowserRouter } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

import AppRoutes from "./app/routes/appRoutes.jsx";
import { ThemeProvider } from "./app/providers/ThemeContext.jsx";

import authService from "@/appwrite/auth.js";
import { login, logout } from "@/store/AuthSlice.js";
import { setCalendars } from "@/store/calendarSlice.js";
import { setTasks } from "@/store/taskSlice.js";

import { bootstrapUserData } from "@/shared/utils/cloudBootstrap.js";
import {
    syncPendingCalendars,
    syncPendingTasks,
} from "@/shared/utils/syncService.js";
import {
    initAutoSync,
    destroyAutoSync,
} from "@/shared/utils/autoSyncManager.js";
import { cleanupOrphanTasks } from "./shared/utils/calendarUtils.js";

import Footer from "@/shared/components/Footer.jsx";

/*
======================================================
LOCALSTORAGE FALLBACK READERS

Only used when Appwrite is unreachable at startup
(offline / network error). Under normal conditions
data comes from cloudBootstrap.
======================================================
*/

function readCached(key) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

export default function App() {

    const [ready, setReady] = useState(false);
    const dispatch = useDispatch();

    useEffect(() => {

        const initializeApp = async () => {
            try {

                const userData = await authService.getCurrentUser();

                if (userData) {

                    const userId = userData.$id;

                    /*
                    1. Set auth state first so the Redux middleware
                       writes subsequent state changes to the correct
                       user-scoped localStorage key.
                    */
                    dispatch(
                        login(JSON.parse(JSON.stringify(userData)))
                    );

                    /*
                    2. PRIMARY: fetch from Appwrite and hydrate Redux.
                       cloudBootstrap merges any unsynced local edits
                       so offline work is not lost.
                    */
                    let bootstrapped = false;

                    try {
                        await bootstrapUserData(userId);
                        bootstrapped = true;
                    } catch (bootstrapError) {
                        /*
                        3. FALLBACK: Appwrite unreachable (offline).
                           Restore from localStorage cache so the app
                           remains usable without a network connection.
                        */
                        console.warn(
                            "Appwrite unreachable — using local cache:",
                            bootstrapError.message || bootstrapError
                        );

                        const calendars = readCached(
                            `timeline_calendars_${userId}`
                        );
                        const tasks = readCached(
                            `timeline_tasks_${userId}`
                        );

                        dispatch(setCalendars(calendars));
                        dispatch(setTasks(tasks));
                    }

                    /*
                    4. Remove any tasks whose calendar was deleted.
                    */
                    cleanupOrphanTasks();

                    /*
                    5. Start background sync.
                    */
                    initAutoSync();

                    /*
                    6. If Appwrite was reachable, immediately flush
                       any pending (offline-created) items that the
                       merge brought in from local cache.
                    */
                    if (bootstrapped) {
                        try {
                            await syncPendingCalendars(userId);
                            await syncPendingTasks(userId);
                        } catch (syncError) {
                            console.warn("Initial sync failed:", syncError);
                        }
                    }

                }

                /*
                No session: auth state already starts logged out.
                Don't dispatch logout() here. The login page is usable
                during this check, so it could undo a fresh login.
                */

            } catch (error) {

                console.error("App init error:", error);
                dispatch(logout());

            } finally {

                setReady(true);
            }
        };

        initializeApp();

        return () => {
            destroyAutoSync();
        };

    }, [dispatch]);

    return (
        <ThemeProvider>
            <BrowserRouter>
                <div className="min-h-screen flex flex-col">
                    <div className="flex-1">
                        <AppRoutes ready={ready} />
                    </div>
                    <Footer />
                </div>
            </BrowserRouter>
        </ThemeProvider>
    );
}
