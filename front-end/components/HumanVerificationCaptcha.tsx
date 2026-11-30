'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';

interface HumanVerificationCaptchaProps {
  onVerify: (isValid: boolean) => void;
  label?: string;
  className?: string;
}

export default function HumanVerificationCaptcha({
  onVerify,
  label = 'Human Verification (Syndicate Clearance)',
  className = '',
}: HumanVerificationCaptchaProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [captchaCode, setCaptchaCode] = useState<string>('');
  const [userInput, setUserInput] = useState<string>('');
  const [isVerified, setIsVerified] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  // Generate random 5-character alphanumeric security code
  const generateRandomCode = useCallback((): string => {
    const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'; // Removed ambiguous characters (0, 1, I, O)
    let result = '';
    for (let i = 0; i < 5; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }, []);

  // Draw the security code on the HTML5 canvas with noise and lines
  const drawCaptcha = useCallback((code: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Canvas dimensions
    const width = canvas.width;
    const height = canvas.height;

    // 1. Background dark syndicate fill
    ctx.fillStyle = '#15130A';
    ctx.fillRect(0, 0, width, height);

    // 2. Add subtle background noise dots
    for (let i = 0; i < 60; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(201, 168, 106, 0.25)' : 'rgba(232, 226, 209, 0.15)';
      ctx.beginPath();
      ctx.arc(
        Math.random() * width,
        Math.random() * height,
        Math.random() * 1.5,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }

    // 3. Add interfering curved lines (anti-OCR)
    for (let i = 0; i < 4; i++) {
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(201, 168, 106, 0.35)' : 'rgba(159, 198, 158, 0.3)';
      ctx.lineWidth = 1 + Math.random();
      ctx.beginPath();
      ctx.moveTo(Math.random() * width, Math.random() * height);
      ctx.bezierCurveTo(
        Math.random() * width,
        Math.random() * height,
        Math.random() * width,
        Math.random() * height,
        Math.random() * width,
        Math.random() * height
      );
      ctx.stroke();
    }

    // 4. Render distorted alphanumeric characters
    const charSpacing = width / (code.length + 1);
    ctx.textBaseline = 'middle';

    for (let i = 0; i < code.length; i++) {
      const char = code[i];
      ctx.save();

      // Random rotation (-18 to +18 deg) and slight offset
      const angle = (Math.random() - 0.5) * 0.45;
      const x = charSpacing * (i + 1) + (Math.random() - 0.5) * 4;
      const y = height / 2 + (Math.random() - 0.5) * 6;

      ctx.translate(x, y);
      ctx.rotate(angle);

      // Gold styling with slight font variation
      ctx.font = `bold ${Math.floor(20 + Math.random() * 4)}px 'Courier New', monospace`;
      ctx.fillStyle = i % 2 === 0 ? '#C9A86A' : '#E8E2D1';
      ctx.shadowColor = 'rgba(201, 168, 106, 0.5)';
      ctx.shadowBlur = 4;

      ctx.fillText(char, -8, 2);
      ctx.restore();
    }
  }, []);

  const refreshCaptcha = useCallback(() => {
    const newCode = generateRandomCode();
    setCaptchaCode(newCode);
    setUserInput('');
    setIsVerified(false);
    setErrorMessage('');
    onVerify(false);
    setTimeout(() => drawCaptcha(newCode), 50);
  }, [generateRandomCode, drawCaptcha, onVerify]);

  // Initial draw
  useEffect(() => {
    refreshCaptcha();
  }, [refreshCaptcha]);

  // Handle user typing and immediate verification
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.toUpperCase().trim();
    setUserInput(val);
    setErrorMessage('');

    if (val.length === captchaCode.length) {
      if (val === captchaCode) {
        setIsVerified(true);
        setErrorMessage('');
        onVerify(true);
      } else {
        setIsVerified(false);
        setErrorMessage('Verification code mismatch. Please try again.');
        onVerify(false);
      }
    } else {
      setIsVerified(false);
      onVerify(false);
    }
  };

  // Audio readout for accessibility
  const playAudio = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(
        captchaCode.split('').join(' ')
      );
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className={`p-4 bg-[#1E1C11] border border-[#C9A86A]/30 rounded-xl space-y-3 ${className}`}>
      <div className="flex items-center justify-between">
        <label className="block text-xs uppercase tracking-wider text-[#C9A86A] font-semibold flex items-center gap-1.5">
          <span>🛡️</span>
          <span>{label}</span>
        </label>
        {isVerified && (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-green-950/60 border border-green-500/40 text-green-400">
            ✓ Human Verified
          </span>
        )}
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        {/* Canvas Display */}
        <div className="relative border border-[#444843] rounded-lg overflow-hidden shrink-0 bg-[#15130A] shadow-inner flex items-center justify-center">
          <canvas
            ref={canvasRef}
            width={160}
            height={44}
            className="block"
            title="CAPTCHA Image"
          />
          <button
            type="button"
            onClick={refreshCaptcha}
            title="Refresh Security Code"
            className="absolute right-1 top-1 p-1 bg-[#1E1C11]/80 hover:bg-[#C9A86A] hover:text-[#15130A] text-[#C9A86A] rounded transition-colors text-xs"
          >
            ↻
          </button>
        </div>

        {/* Input & Audio Button */}
        <div className="flex-1 flex gap-2">
          <input
            type="text"
            maxLength={5}
            value={userInput}
            onChange={handleInputChange}
            disabled={isVerified}
            placeholder="Type 5-digit code"
            className={`w-full px-3 py-2.5 bg-[#15130A] border rounded-lg text-[#E8E2D1] text-sm font-mono tracking-widest uppercase focus:outline-none transition-colors ${
              isVerified
                ? 'border-green-500/60 bg-green-950/20 text-green-300'
                : errorMessage
                ? 'border-red-500/60'
                : 'border-[#444843] focus:border-[#C9A86A]'
            }`}
          />
          <button
            type="button"
            onClick={playAudio}
            title="Listen to verification code"
            className="px-2.5 py-2 bg-[#15130A] border border-[#444843] hover:border-[#C9A86A] text-[#C9A86A] rounded-lg text-xs transition-colors shrink-0"
          >
            🔊
          </button>
        </div>
      </div>

      {errorMessage && (
        <p className="text-[11px] text-red-400 flex items-center gap-1 font-mono">
          <span>⚠️</span> {errorMessage}
        </p>
      )}

      {!isVerified && !errorMessage && (
        <p className="text-[11px] text-[#8E928C] font-mono">
          Enter the security code shown above to verify human clearance.
        </p>
      )}
    </div>
  );
}
