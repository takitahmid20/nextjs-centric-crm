/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import React from 'react';
import { useCRM } from '../context/CRMContext';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, AlertTriangle, AlertCircle, Info, X } from 'lucide-react';

export default function MainLayoutContent({ children }: { children: React.ReactNode }) {
  const { collapsedSidebar, toasts, dismissToast } = useCRM();

  return (
    <div id="centric-crm-frame" className="min-h-screen bg-[#F5F6F8] font-sans">
      {/* 1. Sidebar Nav Section */}
      <Sidebar />

      {/* 2. Scrollable Core Grid Spacing */}
      <div 
        id="crm-content-container"
        className="transition-all duration-200 min-h-screen flex flex-col"
        style={{ paddingLeft: collapsedSidebar ? '72px' : '260px' }}
      >
        {/* Top Navbar Component */}
        <Navbar />

        {/* Dynamic workspace page render */}
        <main 
          id="crm-viewport" 
          className="flex-1 p-6 max-w-7xl w-full mx-auto"
        >
          {children}
        </main>

        {/* Professional Minimal Corporate Status Footer - No larping info */}
        <footer className="py-4 border-t border-[#E5E7EB] bg-white text-center text-[#6B7280] text-[10px] uppercase tracking-wider select-none font-medium">
          Centric CRM Suite • Enterprise Solutions • Local cache active 
        </footer>
      </div>

      {/* Modern High-End Floating Toasts overlay container */}
      <div 
        id="crm-toasts-portal" 
        className="fixed top-4 right-4 z-[9999] flex flex-col gap-2.5 w-full max-w-md pointer-events-none p-4"
      >
        <AnimatePresence>
          {toasts.map((toast) => {
            const isSuccess = toast.type === 'success';
            const isError = toast.type === 'error';
            const isWarning = toast.type === 'warning';
            
            let strokeColor = 'text-emerald-500';
            let bgFill = 'bg-white border-emerald-100';
            let ToastIcon = CheckCircle2;

            if (isError) {
              strokeColor = 'text-red-500';
              bgFill = 'bg-white border-red-100';
              ToastIcon = AlertCircle;
            } else if (isWarning) {
              strokeColor = 'text-amber-500';
              bgFill = 'bg-white border-amber-100';
              ToastIcon = AlertTriangle;
            } else if (toast.type === 'info') {
              strokeColor = 'text-blue-500';
              bgFill = 'bg-white border-blue-100';
              ToastIcon = Info;
            }

            return (
              <motion.div
                key={toast.id}
                id={`toast-card-${toast.id}`}
                layout
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, y: -10, transition: { duration: 0.2 } }}
                className={`pointer-events-auto flex items-start gap-3 p-4 rounded-[8px] bg-white border shadow-md ${bgFill} max-w-sm ml-auto`}
              >
                <div className={`flex-shrink-0 mt-0.5 ${strokeColor}`}>
                  <ToastIcon className="h-5 w-5" />
                </div>
                <div className="flex-1 text-[13px] text-[#111827] leading-relaxed pr-2 font-medium">
                  {toast.message}
                </div>
                <button
                  onClick={() => dismissToast(toast.id)}
                  className="flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors rounded-full p-0.5 hover:bg-gray-100"
                  aria-label="Dismiss notification"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
