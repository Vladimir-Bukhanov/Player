import { useEffect, useRef, useState } from 'react';
import styles from './CustomSelect.module.css';

type Option = {
  value: string;
  label: string;
};

type CustomSelectProps = {
  options: Option[];
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
};

export default function CustomSelect({
  options,
  placeholder = 'Select Item',
  value,
  onChange,
}: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [internalValue, setInternalValue] = useState(value ?? '');
  const rootRef = useRef<HTMLDivElement>(null);

  const selectedValue = value ?? internalValue;
  const selectedLabel =
    options.find((option) => option.value === selectedValue)?.label ??
    placeholder;

  useEffect(() => {
    if (!isOpen) return;

    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('mousedown', closeOnOutsideClick);
    document.addEventListener('keydown', closeOnEscape);

    return () => {
      document.removeEventListener('mousedown', closeOnOutsideClick);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [isOpen]);

  const handleSelect = (nextValue: string) => {
    if (value === undefined) setInternalValue(nextValue);
    onChange?.(nextValue);
    setIsOpen(false);
  };

  return (
    <div className={styles.select} ref={rootRef}>
      <button
        type="button"
        className={styles.select__trigger}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        <span>{selectedLabel}</span>
        <span
          className={
            isOpen
              ? `${styles.select__arrow} ${styles.select__arrow_open}`
              : styles.select__arrow
          }
        />
      </button>

      {isOpen && (
        <ul className={styles.select__list} role="listbox">
          {options.map((option) => (
            <li key={option.value}>
              <button
                type="button"
                role="option"
                aria-selected={selectedValue === option.value}
                className={
                  selectedValue === option.value
                    ? `${styles.select__option} ${styles.select__option_active}`
                    : styles.select__option
                }
                onClick={() => handleSelect(option.value)}
              >
                {option.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
