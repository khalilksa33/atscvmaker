/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { CVData, TemplateId } from '../types';
import { PDFDocument } from './PDFDocument';
import { pdf } from '@react-pdf/renderer';
import { PayPalButtons } from "@paypal/react-paypal-js";
import { Download, Check, ShieldCheck, X, Loader2, CreditCard } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface DownloadHeaderProps {
  cvData: CVData;
  templateId: TemplateId;
  accentColor: string;
}

export const DownloadHeader: React.FC<DownloadHeaderProps> = ({ cvData, templateId, accentColor }) => {
  const [isPaid, setIsPaid] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDownload = async () => {
    if (!isPaid) {
      setIsModalOpen(true);
      return;
    }

    setIsGenerating(true);
    try {
       const blob = await pdf(<PDFDocument data={cvData} templateId={templateId} accentColor={accentColor} />).toBlob();
       const url = URL.createObjectURL(blob);
       const link = document.createElement('a');
       link.href = url;
       link.download = `${cvData.personalInfo.fullName.replace(/\s+/g, '_')}_Resume.pdf`;
       document.body.appendChild(link);
       link.click();
       document.body.removeChild(link);
       URL.revokeObjectURL(url);
    } catch (err) {
       console.error(err);
       setError("Failed to generate PDF. Please try again.");
    } finally {
       setIsGenerating(false);
    }
  };

  return (
    <>
      <div className="flex items-center gap-4">
        {isPaid ? (
          <div className="flex items-center gap-2 text-green-600 bg-green-50 px-3 py-1.5 rounded-full border border-green-100 lg:flex hidden">
            <ShieldCheck size={16} />
            <span className="text-xs font-bold uppercase tracking-wider">Premium Access</span>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-slate-400 lg:flex hidden">
            <CreditCard size={16} />
            <span className="text-xs font-bold uppercase tracking-wider">$2.00 to Export</span>
          </div>
        )}

        <button
          onClick={handleDownload}
          disabled={isGenerating}
          className={cn(
            "flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm transition-all shadow-md active:scale-95",
            isPaid 
              ? "bg-slate-900 text-white hover:bg-slate-800" 
              : "bg-blue-600 text-white hover:bg-blue-700"
          )}
        >
          {isGenerating ? (
            <Loader2 className="animate-spin" size={18} />
          ) : (
            <Download size={18} />
          )}
          {isGenerating ? 'Generating...' : isPaid ? 'Download PDF' : 'Pay & Download'}
        </button>
      </div>

      {/* Payment Modal */}
      {isModalOpen && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="p-6 border-b flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-xl">Unlock Premium Export</h3>
                  <p className="text-sm text-slate-500 font-medium">One-time payment for your professional CV</p>
                </div>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                >
                  <X size={20} className="text-slate-400" />
                </button>
              </div>

              <div className="p-8 space-y-6">
                <div className="bg-blue-50 rounded-xl p-4 flex items-center justify-between border border-blue-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                      <Download size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-blue-600 uppercase tracking-widest">Selected Item</p>
                      <p className="font-bold text-slate-800">High-Resolution PDF</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-black text-slate-900">$2.00</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Secure Payment</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="text-center space-y-2 mb-4">
                    <p className="text-sm text-slate-600 font-medium">
                      Select your payment method below. You will receive immediate access to download your vector-based PDF.
                    </p>
                  </div>

                  <div className="w-full">
                    <PayPalButtons
                      style={{ layout: "vertical", shape: "rect", label: "pay" }}
                      createOrder={(data, actions) => {
                        return actions.order.create({
                          intent: "CAPTURE",
                          purchase_units: [
                            {
                              amount: {
                                currency_code: "USD",
                                value: "2.00",
                              },
                              description: "ATS CV Pro - Professional Resume Export"
                            },
                          ],
                        });
                      }}
                      onApprove={(data, actions) => {
                         if (!actions.order) return Promise.resolve();
                         return actions.order.capture().then((details) => {
                           setIsPaid(true);
                           setIsModalOpen(false);
                           // Automatically trigger download after payment
                           setTimeout(() => handleDownload(), 500);
                         });
                      }}
                      onError={(err) => {
                        setError("Payment failed. Please try again.");
                      }}
                    />
                  </div>
                </div>

                <div className="flex flex-col items-center gap-2 pt-2">
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <ShieldCheck size={14} />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Encrypted & Secure Transaction</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>,
        document.body
      )}

      {error && createPortal(
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-red-600 text-white px-6 py-3 rounded-xl shadow-xl z-[9999] flex items-center gap-3 font-bold"
        >
          <span>{error}</span>
          <button onClick={() => setError(null)} className="p-1 hover:bg-white/20 rounded-full">
            <X size={16} />
          </button>
        </motion.div>,
        document.body
      )}
    </>
  );
};
