import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { Suspense } from 'react';
 
import { RouterProvider, createRouter } from '@tanstack/react-router';
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";

// Import the generated route tree
import { routeTree } from './routeTree.gen';

const router = createRouter({
    routeTree,
    defaultStaleTime: 5000,
    // defaultErrorComponent:AppErrorComponent,
    scrollRestoration: true,
    defaultNotFoundComponent: () => {
        return "Not Found";
    },
});

createRoot(document.getElementById('root')).render(
    <StrictMode>
                <Suspense fallback={<div>Loading...</div>}>
            <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
                    <RouterProvider router={router} />
        <Toaster  position="top-right" />

            </ThemeProvider>
                </Suspense>
    </StrictMode>,
);
