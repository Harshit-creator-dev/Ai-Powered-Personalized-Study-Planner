import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { KeyRound, Mail, ArrowRight, RefreshCw, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';

export const VerifyOtpPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { verifyOtp, resendOtp } = useAuth();
  const { showNotification } = useApp();

  const searchParams = new URLSearchParams(location.search);
  const emailFromUrl = searchParams.get('email') || location.state?.email || '';

  const [email, setEmail] = useState(emailFromUrl);
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [countdown, setCountdown] = useState(60);

  // Countdown timer for resend
  useEffect(() => {
    let timer;
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [countdown]);

  const handleVerify = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!email.trim()) {
      setErrorMessage('Please provide your email address.');
      return;
    }

    if (!otp.trim() || otp.trim().length !== 6) {
      setErrorMessage('Please enter the 6-digit verification code.');
      return;
    }

    setIsLoading(true);
    try {
      const res = await verifyOtp(email.trim(), otp.trim());
      if (res.success) {
        showNotification('Email verified successfully! You can now log in with your password.', 'success', 5000);
        navigate('/login', { state: { email: email.trim() } });
      } else {
        setErrorMessage(res.message || 'Verification failed. Please check the OTP.');
      }
    } catch (err) {
      setErrorMessage(err.message || 'Invalid or expired OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    if (countdown > 0 || !email.trim()) return;
    setIsResending(true);
    setErrorMessage('');
    try {
      const res = await resendOtp(email.trim());
      if (res.success) {
        showNotification('A new OTP has been sent to your email.', 'success', 4000);
        setCountdown(60);
      } else {
        setErrorMessage(res.message || 'Failed to resend OTP.');
      }
    } catch (err) {
      setErrorMessage(err.message || 'Failed to resend OTP. Please try again.');
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div style={{ minHeight: 'calc(100vh - 140px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px 12px' }}>
      <div
        className="card-3d"
        style={{
          width: '100%',
          maxWidth: '480px',
          padding: 'clamp(24px, 5vw, 40px)',
          backgroundColor: '#ffffff',
          borderRadius: '24px',
          boxShadow: '0 20px 40px -15px rgba(99, 102, 241, 0.15)',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '16px',
              background: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              boxShadow: '0 8px 16px -4px rgba(16, 185, 129, 0.35)',
              marginBottom: '16px',
            }}
          >
            <KeyRound size={28} />
          </div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.02em', marginBottom: '8px' }}>
            Verify Your Email
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9375rem' }}>
            We've sent a 6-digit verification code to
          </p>
          <div
            style={{
              display: 'inline-block',
              marginTop: '6px',
              padding: '4px 14px',
              borderRadius: '20px',
              backgroundColor: '#f1f5f9',
              fontWeight: 600,
              color: 'var(--primary)',
              fontSize: '0.9375rem',
            }}
          >
            {email || 'your email address'}
          </div>
        </div>

        {errorMessage && (
          <div
            style={{
              padding: '12px 16px',
              borderRadius: '12px',
              backgroundColor: '#fef2f2',
              border: '1px solid #fee2e2',
              color: '#b91c1c',
              fontSize: '0.875rem',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              marginBottom: '20px',
            }}
          >
            <AlertCircle size={18} style={{ flexShrink: 0 }} />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleVerify} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Email field if not provided */}
          {!emailFromUrl && (
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your registered email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ paddingLeft: '42px' }}
                  required
                />
              </div>
            </div>
          )}

          {/* OTP Code */}
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label" style={{ textAlign: 'center', display: 'block', marginBottom: '10px' }}>
              Enter 6-Digit Verification Code
            </label>
            <input
              type="text"
              maxLength={6}
              className="form-control"
              placeholder="••••••"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
              style={{
                fontSize: '1.75rem',
                letterSpacing: '12px',
                textAlign: 'center',
                fontWeight: 700,
                color: 'var(--primary)',
                padding: '14px',
                borderRadius: '16px',
              }}
              autoFocus
              required
            />
          </div>

          {/* Verify Button */}
          <button
            type="submit"
            className="btn btn-primary btn-lg"
            disabled={isLoading || otp.length < 6}
            style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
          >
            {isLoading ? (
              <span>Verifying OTP...</span>
            ) : (
              <>
                <span>Verify & Proceed to Login</span>
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        {/* Resend Code Section */}
        <div style={{ marginTop: '24px', textAlign: 'center', paddingTop: '18px', borderTop: '1px solid #f1f5f9' }}>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
            Didn't receive the email code? Check your spam folder or
          </p>
          <button
            type="button"
            onClick={handleResend}
            disabled={countdown > 0 || isResending}
            style={{
              background: 'none',
              border: 'none',
              color: countdown > 0 ? '#94a3b8' : 'var(--primary)',
              fontWeight: 700,
              fontSize: '0.875rem',
              cursor: countdown > 0 ? 'not-allowed' : 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <RefreshCw size={14} className={isResending ? 'animate-spin' : ''} />
            {countdown > 0 ? `Resend OTP in ${countdown}s` : 'Resend Code Now'}
          </button>
        </div>

        <div style={{ marginTop: '16px', textAlign: 'center' }}>
          <Link to="/register" style={{ fontSize: '0.8125rem', color: '#64748b', textDecoration: 'none' }}>
            ← Back to Registration
          </Link>
        </div>
      </div>
    </div>
  );
};
