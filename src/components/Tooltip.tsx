import {
  cloneElement,
  isValidElement,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent,
  type PointerEvent,
  type ReactElement,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";

export type TooltipSide = "top" | "bottom" | "left" | "right";

interface TriggerProps {
  onPointerEnter?: (event: PointerEvent<HTMLElement>) => void;
  onPointerLeave?: (event: PointerEvent<HTMLElement>) => void;
  onPointerDown?: (event: PointerEvent<HTMLElement>) => void;
  onFocus?: (event: FocusEvent<HTMLElement>) => void;
  onBlur?: (event: FocusEvent<HTMLElement>) => void;
  "aria-describedby"?: string;
}

export interface TooltipProps {
  content?: ReactNode;
  children: ReactElement<TriggerProps>;
  side?: TooltipSide;
  delay?: number;
  disabled?: boolean;
  hideOnClick?: boolean;
  onlyWhenTruncated?: boolean;
  mono?: boolean;
  maxWidth?: number;
}

interface OpenState {
  trigger: HTMLElement;
  ready: boolean;
}

const GAP = 8;
const VIEWPORT_PADDING = 10;
const ARROW_INSET = 12;

function isFocusVisible(element: HTMLElement): boolean {
  try {
    return element.matches(":focus-visible");
  } catch {
    return true;
  }
}

export default function Tooltip({
  content,
  children,
  side = "top",
  delay = 140,
  disabled = false,
  hideOnClick = true,
  onlyWhenTruncated = false,
  mono = false,
  maxWidth = 260,
}: TooltipProps) {
  const [openState, setOpenState] = useState<OpenState | null>(null);
  const tooltipId = useId();
  const tooltipRef = useRef<HTMLDivElement | null>(null);
  const arrowRef = useRef<HTMLSpanElement | null>(null);

  const activeTrigger =
    openState?.ready && !disabled && Boolean(content) ? openState.trigger : null;
  const isVisible = activeTrigger !== null;

  useEffect(() => {
    if (!openState || openState.ready || disabled || !content) return;

    const timerId = window.setTimeout(() => {
      setOpenState((current) =>
        current && current.trigger === openState.trigger
          ? { trigger: current.trigger, ready: true }
          : current
      );
    }, delay);

    return () => window.clearTimeout(timerId);
  }, [openState, delay, disabled, content]);

  useEffect(() => {
    if (!isVisible) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenState(null);
      }
    };

    const handleDismiss = () => setOpenState(null);

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("scroll", handleDismiss, { capture: true, passive: true });
    window.addEventListener("resize", handleDismiss);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("scroll", handleDismiss, { capture: true });
      window.removeEventListener("resize", handleDismiss);
    };
  }, [isVisible]);

  useLayoutEffect(() => {
    if (!activeTrigger) return;
    const tip = tooltipRef.current;
    const arrow = arrowRef.current;
    if (!tip) return;

    const triggerRect = activeTrigger.getBoundingClientRect();
    const tipRect = tip.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    let resolvedSide: TooltipSide = side;

    if (
      side === "top" &&
      triggerRect.top - tipRect.height - GAP < VIEWPORT_PADDING &&
      vh - triggerRect.bottom - GAP >= tipRect.height + VIEWPORT_PADDING
    ) {
      resolvedSide = "bottom";
    } else if (
      side === "bottom" &&
      triggerRect.bottom + tipRect.height + GAP > vh - VIEWPORT_PADDING &&
      triggerRect.top - GAP >= tipRect.height + VIEWPORT_PADDING
    ) {
      resolvedSide = "top";
    } else if (
      side === "left" &&
      triggerRect.left - tipRect.width - GAP < VIEWPORT_PADDING &&
      vw - triggerRect.right - GAP >= tipRect.width + VIEWPORT_PADDING
    ) {
      resolvedSide = "right";
    } else if (
      side === "right" &&
      triggerRect.right + tipRect.width + GAP > vw - VIEWPORT_PADDING &&
      triggerRect.left - GAP >= tipRect.width + VIEWPORT_PADDING
    ) {
      resolvedSide = "left";
    }

    let left: number;
    let top: number;

    if (resolvedSide === "top" || resolvedSide === "bottom") {
      left = triggerRect.left + triggerRect.width / 2 - tipRect.width / 2;
      left = Math.min(
        Math.max(VIEWPORT_PADDING, left),
        Math.max(VIEWPORT_PADDING, vw - tipRect.width - VIEWPORT_PADDING)
      );
      top =
        resolvedSide === "top"
          ? triggerRect.top - tipRect.height - GAP
          : triggerRect.bottom + GAP;
      top = Math.min(
        Math.max(VIEWPORT_PADDING, top),
        Math.max(VIEWPORT_PADDING, vh - tipRect.height - VIEWPORT_PADDING)
      );
    } else {
      top = triggerRect.top + triggerRect.height / 2 - tipRect.height / 2;
      top = Math.min(
        Math.max(VIEWPORT_PADDING, top),
        Math.max(VIEWPORT_PADDING, vh - tipRect.height - VIEWPORT_PADDING)
      );
      left =
        resolvedSide === "left"
          ? triggerRect.left - tipRect.width - GAP
          : triggerRect.right + GAP;
      left = Math.min(
        Math.max(VIEWPORT_PADDING, left),
        Math.max(VIEWPORT_PADDING, vw - tipRect.width - VIEWPORT_PADDING)
      );
    }

    tip.style.left = `${Math.round(left)}px`;
    tip.style.top = `${Math.round(top)}px`;
    tip.dataset.side = resolvedSide;

    if (arrow) {
      arrow.style.left = "";
      arrow.style.right = "";
      arrow.style.top = "";
      arrow.style.bottom = "";

      if (resolvedSide === "top" || resolvedSide === "bottom") {
        const triggerCenterX = triggerRect.left + triggerRect.width / 2;
        const clampedArrowX = Math.min(
          Math.max(ARROW_INSET, triggerCenterX - left),
          Math.max(ARROW_INSET, tipRect.width - ARROW_INSET)
        );
        arrow.style.left = `${Math.round(clampedArrowX - 4)}px`;
        if (resolvedSide === "top") {
          arrow.style.bottom = "-4px";
        } else {
          arrow.style.top = "-4px";
        }
      } else {
        const triggerCenterY = triggerRect.top + triggerRect.height / 2;
        const clampedArrowY = Math.min(
          Math.max(ARROW_INSET, triggerCenterY - top),
          Math.max(ARROW_INSET, tipRect.height - ARROW_INSET)
        );
        arrow.style.top = `${Math.round(clampedArrowY - 4)}px`;
        if (resolvedSide === "left") {
          arrow.style.right = "-4px";
        } else {
          arrow.style.left = "-4px";
        }
      }
    }

    tip.style.opacity = "1";
    tip.style.transform = "translate3d(0, 0, 0)";
  }, [activeTrigger, side, content]);

  if (!isValidElement(children) || !content) {
    return children;
  }

  const canOpenForNode = (node: HTMLElement) => {
    if (disabled || !content) return false;
    if (onlyWhenTruncated) {
      return node.scrollWidth > node.clientWidth + 1;
    }
    return true;
  };

  const childProps = children.props;

  const existingDescribedBy = childProps["aria-describedby"];
  const describedBy = isVisible
    ? existingDescribedBy
      ? `${existingDescribedBy} ${tooltipId}`
      : tooltipId
    : existingDescribedBy;

  const clonedTrigger = cloneElement(children, {
    "aria-describedby": describedBy,
    onPointerEnter: (event: PointerEvent<HTMLElement>) => {
      childProps.onPointerEnter?.(event);
      if (event.pointerType === "touch") return;
      const node = event.currentTarget;
      if (!canOpenForNode(node)) return;
      setOpenState({ trigger: node, ready: delay <= 0 });
    },
    onPointerLeave: (event: PointerEvent<HTMLElement>) => {
      childProps.onPointerLeave?.(event);
      setOpenState(null);
    },
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      childProps.onPointerDown?.(event);
      if (hideOnClick) {
        setOpenState(null);
      }
    },
    onFocus: (event: FocusEvent<HTMLElement>) => {
      childProps.onFocus?.(event);
      const node = event.currentTarget;
      if (isFocusVisible(node) && canOpenForNode(node)) {
        setOpenState({ trigger: node, ready: true });
      }
    },
    onBlur: (event: FocusEvent<HTMLElement>) => {
      childProps.onBlur?.(event);
      setOpenState(null);
    },
  });

  return (
    <>
      {clonedTrigger}
      {isVisible &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={tooltipRef}
            id={tooltipId}
            role="tooltip"
            style={{
              maxWidth: `${maxWidth}px`,
              opacity: 0,
              transform: "translate3d(0, 2px, 0)",
            }}
            className={`pointer-events-none fixed left-0 top-0 z-[70] rounded border border-ink/10 bg-ink px-2.5 py-1.5 text-paper shadow-[0_8px_24px_-8px_rgba(0,0,0,0.35)] transition-[opacity,transform] duration-150 ease-out ${
              mono
                ? "font-mono text-[11px] leading-snug"
                : "text-xs leading-snug font-normal"
            }`}
          >
            <span className="relative z-10 block">{content}</span>
            <span
              ref={arrowRef}
              aria-hidden="true"
              className="absolute h-2 w-2 rotate-45 bg-ink"
            />
          </div>,
          document.body
        )}
    </>
  );
}
