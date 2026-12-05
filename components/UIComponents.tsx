// components/UIComponents.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { m, AnimatePresence, useDragControls } from 'framer-motion';
import { Search, X, ChevronRight } from 'lucide-react';
import { useModalLock, useHistoryModal } from '../lib/hooks';
import { backdropVariants, sheetVariants } from '../lib/motion';

/* ============================================================================
   1. Button (Emerald Pill Button)
   ============================================================================ */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'utility' | 'ghost';
  block?: boolean;
}

export const Button = React.memo(
  ({
    variant = 'primary',
    block = false,
    className = '',
    children,
    ...props
  }: ButtonProps) => {
    const classes = [
      'ios-btn',
      `ios-btn--${variant}`,
      block ? 'ios-btn--block' : '',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <button className={classes} {...props}>
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';

/* ============================================================================
   2. IconButton (44x44 Circular Tap Target)
   ============================================================================ */
export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
}

export const IconButton = React.memo(
  ({ label, className = '', children, ...props }: IconButtonProps) => (
    <button
      type="button"
      aria-label={label}
      className={`ios-icon-btn ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  )
);
IconButton.displayName = 'IconButton';

/* ============================================================================
   3. Badge (Status Pill with Dot)
   ============================================================================ */
export type BadgeTone = 'approved' | 'pending' | 'rejected' | 'neutral' | 'accent';

export const Badge = React.memo(
  ({
    tone = 'neutral',
    dot = true,
    className = '',
    children,
  }: {
    tone?: BadgeTone;
    dot?: boolean;
    className?: string;
    children: React.ReactNode;
  }) => (
    <span className={`ios-badge ios-badge--${tone} ${className}`.trim()}>
      {dot && <span className="ios-badge__dot" aria-hidden="true" />}
      {children}
    </span>
  )
);
Badge.displayName = 'Badge';

/* ============================================================================
   4. Card (Surface-Fill Card, 16px Radius)
   ============================================================================ */
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  tappable?: boolean;
}

export const Card = React.memo(
  ({ tappable = false, className = '', children, ...props }: CardProps) => (
    <div
      className={`ios-card ${tappable ? 'ios-card--tappable' : ''} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  )
);
Card.displayName = 'Card';

/* ============================================================================
   5. GroupedList & ListRow
   ============================================================================ */
export const GroupedList = React.memo(
  ({
    header,
    className = '',
    children,
  }: {
    header?: string;
    className?: string;
    children: React.ReactNode;
  }) => (
    <section className={`ios-group-wrap ${className}`.trim()}>
      {header && <div className="ios-group-header">{header}</div>}
      <div className="ios-grouped-list">{children}</div>
    </section>
  )
);
GroupedList.displayName = 'GroupedList';

export interface ListRowProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  chevron?: boolean;
  onClick?: () => void;
  className?: string;
}

export const ListRow = React.memo(
  ({
    title,
    subtitle,
    leading,
    trailing,
    chevron = false,
    onClick,
    className = '',
  }: ListRowProps) => {
    const isTappable = typeof onClick === 'function';
    const content = (
      <>
        {leading}
        <div className="ios-list-row__main">
          <div className="ios-list-row__title">{title}</div>
          {subtitle && <div className="ios-list-row__sub">{subtitle}</div>}
        </div>
        {(trailing || chevron) && (
          <div className="ios-list-row__trailing">
            {trailing}
            {chevron && (
              <ChevronRight
                size={18}
                style={{ color: 'var(--ink-tertiary)' }}
                aria-hidden="true"
              />
            )}
          </div>
        )}
      </>
    );

    if (isTappable) {
      return (
        <button
          type="button"
          onClick={onClick}
          className={`ios-list-row ios-list-row--tappable ${className}`.trim()}
        >
          {content}
        </button>
      );
    }

    return <div className={`ios-list-row ${className}`.trim()}>{content}</div>;
  }
);
ListRow.displayName = 'ListRow';

/* ============================================================================
   6. SearchField (Pill, 44px Height, 16px Font Size)
   ============================================================================ */
export interface SearchFieldProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  inputRef?: React.RefObject<HTMLInputElement>;
  ariaLabel?: string;
  className?: string;
}

export const SearchField = React.memo(
  ({
    value,
    onChange,
    placeholder = 'Search',
    inputRef,
    ariaLabel = 'Search',
    className = '',
  }: SearchFieldProps) => (
    <div className={`ios-search ${className}`.trim()}>
      <Search size={16} className="ios-search__icon" aria-hidden="true" />
      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="ios-search__input"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="ios-search__clear"
        >
          <X size={14} />
        </button>
      )}
    </div>
  )
);
SearchField.displayName = 'SearchField';

/* ============================================================================
   7. SegmentedControl (Pill Segmented Control)
   ============================================================================ */
export interface SegmentedOption {
  label: string;
  value: string;
}

export const SegmentedControl = React.memo(
  ({
    options,
    value,
    onChange,
    ariaLabel = 'Filter options',
    className = '',
  }: {
    options: (string | SegmentedOption)[];
    value: string;
    onChange: (val: string) => void;
    ariaLabel?: string;
    className?: string;
  }) => (
    <div className={`ios-seg ${className}`.trim()} role="group" aria-label={ariaLabel}>
      {options.map((opt) => {
        const item = typeof opt === 'string' ? { label: opt, value: opt } : opt;
        const active = value === item.value;
        return (
          <button
            key={item.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(item.value)}
            className="ios-seg__btn"
          >
            {item.label}
          </button>
        );
      })}
    </div>
  )
);
SegmentedControl.displayName = 'SegmentedControl';

/* ============================================================================
   8. BottomSheet (24px Top Radius, Grabber, Drag to Close)
   ============================================================================ */
export interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  headerAction?: React.ReactNode;
  footer?: React.ReactNode;
  zIndex?: number;
  ariaLabel?: string;
  children: React.ReactNode;
}

export function BottomSheet({
  open,
  onClose,
  title,
  headerAction,
  footer,
  zIndex = 9500,
  ariaLabel = 'Sheet',
  children,
}: BottomSheetProps) {
  const [mounted, setMounted] = useState(false);
  const dragControls = useDragControls();

  useEffect(() => {
    setMounted(true);
  }, []);

  useModalLock(open);
  useHistoryModal(open, onClose);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          className="ios-sheet-root"
          style={{ zIndex }}
          role="dialog"
          aria-modal="true"
          aria-label={ariaLabel}
        >
          <m.div
            className="ios-sheet-backdrop"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
          />
          <m.div
            className="ios-sheet-panel"
            variants={sheetVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            drag="y"
            dragControls={dragControls}
            dragListener={false}
            dragConstraints={{ top: 0 }}
            dragElastic={0.25}
            onDragEnd={(_, info) => {
              if (info.offset.y > 120 || info.velocity.y > 500) {
                onClose();
              }
            }}
          >
            <div
              className="ios-sheet-grabber-area"
              onPointerDown={(e) => dragControls.start(e)}
            >
              <div className="ios-sheet-grabber" />
            </div>

            {(title || headerAction) && (
              <div className="ios-sheet-header">
                {title ? <h2>{title}</h2> : <span />}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {headerAction}
                  <IconButton label="Close" onClick={onClose}>
                    <X size={18} />
                  </IconButton>
                </div>
              </div>
            )}

            <div className="ios-sheet-body">{children}</div>

            {footer && <div className="ios-sheet-footer">{footer}</div>}
          </m.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}

/* ============================================================================
   9. Skeleton
   ============================================================================ */
export const Skeleton = React.memo(
  ({
    height = 80,
    className = '',
    style,
  }: {
    height?: number | string;
    className?: string;
    style?: React.CSSProperties;
  }) => (
    <div
      className={`ios-skeleton ${className}`.trim()}
      style={{ height, ...style }}
      aria-hidden="true"
    />
  )
);
Skeleton.displayName = 'Skeleton';