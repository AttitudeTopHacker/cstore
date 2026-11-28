import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AlertTriangle, Info, CheckCircle, X, Loader2, ShieldAlert } from 'lucide-react';

const ConfirmModal = ({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  type = 'danger',
  loading: externalLoading = false,
}) => {
  const [isClosing, setIsClosing] = useState(false);
  const [rendered, setRendered] = useState(isOpen);
  const [internalLoading, setInternalLoading] = useState(false);

  const isLoading = externalLoading || internalLoading;

  useEffect(() => {
    if (isOpen) {
      setRendered(true);
      setIsClosing(false);
      setInternalLoading(false);
      document.body.style.overflow = 'hidden';
    } else if (!isClosing) {
      setRendered(false);
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Escape key listener for keyboard accessibility
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen && !isClosing && !isLoading) {
        handleDismiss(onCancel);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isClosing, isLoading, onCancel]);

  const handleDismiss = (callback) => {
    if (isClosing || isLoading) return;
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      setRendered(false);
      if (callback) callback();
    }, 220);
  };

  const handleConfirmClick = async () => {
    if (isClosing || isLoading) return;
    if (onConfirm) {
      try {
        const result = onConfirm();
        if (result && typeof result.then === 'function') {
          setInternalLoading(true);
          await result;
        }
      } catch (err) {
        console.error('ConfirmModal onConfirm error:', err);
      } finally {
        setInternalLoading(false);
      }
    }
  };

  if (!rendered && !isOpen) return null;

  const icons = {
    danger: <AlertTriangle size={32} color="#ff416c" />,
    warning: <ShieldAlert size={32} color="#f59e0b" />,
    info: <Info size={32} color="#6366f1" />,
    primary: <Info size={32} color="#6366f1" />,
    success: <CheckCircle size={32} color="#22c55e" />,
  };

  const confirmGradients = {
    danger: 'linear-gradient(135deg, #ff416c 0%, #ff4b2b 100%)',
    warning: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    info: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
    primary: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
    success: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
  };

  const confirmGlows = {
    danger: 'rgba(255, 65, 108, 0.45)',
    warning: 'rgba(245, 158, 11, 0.45)',
    info: 'rgba(99, 102, 241, 0.45)',
    primary: 'rgba(99, 102, 241, 0.45)',
    success: 'rgba(34, 197, 94, 0.45)',
  };

  const iconCircleBg = {
    danger: 'rgba(255, 65, 108, 0.12)',
    warning: 'rgba(245, 158, 11, 0.12)',
    info: 'rgba(99, 102, 241, 0.12)',
    primary: 'rgba(99, 102, 241, 0.12)',
    success: 'rgba(34, 197, 94, 0.12)',
  };

  const iconCircleBorder = {
    danger: '2px solid rgba(255, 65, 108, 0.3)',
    warning: '2px solid rgba(245, 158, 11, 0.3)',
    info: '2px solid rgba(99, 102, 241, 0.3)',
    primary: '2px solid rgba(99, 102, 241, 0.3)',
    success: '2px solid rgba(34, 197, 94, 0.3)',
  };

  return createPortal(
    <div
      onClick={() => handleDismiss(onCancel)}
      className={isClosing ? 'modal-backdrop-out' : 'modal-backdrop-in'}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(2, 6, 23, 0.85)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 99999,
        padding: '1rem',
      }}
    >
      {/* Modal Card */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={isClosing ? 'modal-card-out' : 'modal-card-in'}
        style={{
          background: '#0b132b',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          padding: 'clamp(1.5rem, 5vw, 2.25rem)',
          borderRadius: '24px',
          maxWidth: 'min(92vw, 420px)',
          width: '100%',
          textAlign: 'center',
          position: 'relative',
          boxShadow: '0 25px 70px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255,255,255,0.05)',
          wordBreak: 'break-word',
        }}
      >
        {/* Top-Right Close Button */}
        <button
          onClick={() => handleDismiss(onCancel)}
          disabled={isLoading}
          title="Close"
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '50%',
            width: '32px',
            height: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#94a3b8',
            cursor: isLoading ? 'not-allowed' : 'pointer',
            transition: 'all 0.2s ease',
            opacity: isLoading ? 0.5 : 1,
          }}
          onMouseEnter={(e) => {
            if (!isLoading) {
              e.currentTarget.style.color = 'white';
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = '#94a3b8';
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
          }}
        >
          <X size={16} />
        </button>

        {/* Icon */}
        <div
          style={{
            width: '68px',
            height: '68px',
            borderRadius: '50%',
            background: iconCircleBg[type] || iconCircleBg.danger,
            border: iconCircleBorder[type] || iconCircleBorder.danger,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.25rem',
          }}
        >
          {icons[type] || icons.danger}
        </div>

        {/* Title */}
        <h3
          style={{
            fontSize: 'clamp(1.2rem, 4vw, 1.45rem)',
            fontWeight: 800,
            color: '#f8fafc',
            marginBottom: '0.65rem',
            letterSpacing: '-0.02em',
          }}
        >
          {title}
        </h3>

        {/* Message */}
        <p
          style={{
            color: '#94a3b8',
            fontSize: '0.92rem',
            lineHeight: 1.6,
            marginBottom: '1.75rem',
          }}
        >
          {message}
        </p>

        {/* Buttons */}
        <div
          style={{
            display: 'flex',
            gap: '0.75rem',
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          {/* Cancel Button */}
          <button
            type="button"
            disabled={isLoading}
            onClick={() => handleDismiss(onCancel)}
            style={{
              flex: '1 1 120px',
              padding: '12px 18px',
              borderRadius: '12px',
              background: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              color: '#94a3b8',
              fontSize: '0.92rem',
              fontWeight: 600,
              cursor: isLoading ? 'not-allowed' : 'pointer',
              fontFamily: 'inherit',
              transition: 'all 0.25s ease',
              opacity: isLoading ? 0.6 : 1,
            }}
            onMouseEnter={(e) => {
              if (!isLoading) {
                e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
                e.currentTarget.style.color = '#f8fafc';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
              e.currentTarget.style.color = '#94a3b8';
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)';
            }}
          >
            {cancelText}
          </button>

          {/* Confirm Button */}
          <button
            type="button"
            disabled={isLoading}
            onClick={handleConfirmClick}
            style={{
              flex: '1 1 120px',
              padding: '12px 18px',
              borderRadius: '12px',
              background: confirmGradients[type] || confirmGradients.danger,
              border: 'none',
              color: 'white',
              fontSize: '0.92rem',
              fontWeight: 700,
              cursor: isLoading ? 'not-allowed' : 'pointer',
              fontFamily: 'inherit',
              boxShadow: `0 4px 20px ${confirmGlows[type] || confirmGlows.danger}`,
              transition: 'all 0.25s ease',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.4rem',
              opacity: isLoading ? 0.8 : 1,
            }}
            onMouseEnter={(e) => {
              if (!isLoading) {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = `0 8px 30px ${confirmGlows[type] || confirmGlows.danger}`;
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = `0 4px 20px ${confirmGlows[type] || confirmGlows.danger}`;
            }}
          >
            {isLoading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span>Processing...</span>
              </>
            ) : (
              confirmText
            )}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ConfirmModal;
