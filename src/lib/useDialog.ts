import { useEffect, useRef } from 'react';

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]';

// 弹窗可以叠放（详情 → 大图），只有最上层响应键盘
const stack: HTMLElement[] = [];

/** 弹窗通用行为：锁定背景滚动、焦点限制在弹窗内、Esc 关闭、关闭后焦点回到原处 */
export function useDialog(onClose: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;

    if (stack.length === 0) {
      const scrollbar = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = 'hidden';
      document.body.style.paddingRight = scrollbar > 0 ? `${scrollbar}px` : '';
    }
    stack.push(dialog);
    dialog.focus({ preventScroll: true });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (stack[stack.length - 1] !== dialog) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        onCloseRef.current();
      } else if (e.key === 'Tab') {
        const items = [...dialog.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
          (el) => el.getClientRects().length > 0,
        );
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        const active = document.activeElement;
        const outside = !dialog.contains(active);
        if (e.shiftKey && (outside || active === first || active === dialog)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (outside || active === last)) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      stack.splice(stack.indexOf(dialog), 1);
      if (stack.length === 0) {
        document.body.style.overflow = '';
        document.body.style.paddingRight = '';
      }
      previouslyFocused?.focus({ preventScroll: true });
    };
  }, []);

  return ref;
}
