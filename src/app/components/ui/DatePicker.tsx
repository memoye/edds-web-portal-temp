"use client";

import { RiArrowLeftSLine, RiArrowRightSLine } from "@remixicon/react";
import type { DayPickerProps } from "react-day-picker";
import { DayPicker } from "react-day-picker";

import { compactButtonVariants } from "@/app/components/ui/Buttons/CompactButton";

import { cn } from "@/utils/cn";

export type CalendarProps = DayPickerProps;

function Calendar({
  classNames,
  showOutsideDays = true,
  ...rest
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      classNames={{
        root: "",
        months: "flex divide-x divide-stroke-soft-200",
        month: "space-y-2",
        month_caption:
          "flex justify-center items-center relative rounded-lg bg-bg-weak-50 h-9",
        caption_label: "text-label-sm text-text-sub-600 select-none",
        nav: "flex items-center",
        button_previous: cn(
          compactButtonVariants({
            variant: "white",
            size: "large",
          }).root({ class: "" }),
          "absolute top-1/2 left-1.5 -translate-y-1/2"
        ),
        button_next: cn(
          compactButtonVariants({
            variant: "white",
            size: "large",
          }).root({ class: "" }),
          "absolute top-1/2 right-1.5 -translate-y-1/2"
        ),
        month_grid: "w-full border-collapse",
        weekdays: "flex gap-2",
        weekday:
          "text-text-soft-400 text-label-sm uppercase size-10 flex items-center justify-center text-center select-none",
        week: "grid grid-flow-col auto-cols-auto w-full mt-2 gap-2",
        day_button: cn(
          // base
          "flex size-10 shrink-0 items-center justify-center rounded-lg text-center text-label-sm text-text-sub-600 outline-none",
          "transition duration-200 ease-out",
          // hover
          "hover:bg-bg-weak-50 hover:text-text-strong-950",
          // focus visible
          "focus:outline-none focus-visible:bg-bg-weak-50 focus-visible:text-text-strong-950"
        ),
        day: cn(
          // base
          "group/cell relative size-10 shrink-0 p-0 select-none",
          // range
          "[&:has(.range_middle)]:bg-primary-alpha-10",
          "first:[&:has([aria-selected])]:rounded-l-lg last:[&:has([aria-selected])]:rounded-r-lg",
          // first range el
          "[&:not(:has(button))+:has(.range_middle)]:rounded-l-lg",
          // last range el
          "[&:not(:has(+_*_button))]:rounded-r-lg",
          // hide before if next sibling not selected
          "[&:not(:has(+_*_[type=button]))]:before:hidden",
          // merged bg
          "before:absolute before:inset-y-0 before:-right-2 before:hidden before:w-2 before:bg-primary-alpha-10",
          "last:[&:has(.range_middle)]:before:hidden",
          // middle
          "[&:has(.range_middle)]:before:block",
          // start
          "[&:has(.range_start)]:before:block [&:has(.range_start)]:before:w-3",
          // end
          "[&:has(.range_end)]:before:right-auto [&:has(.range_end)]:before:left-0 [&:has(.range_end):not(:first-child)]:before:!block"
        ),
        range_start: "range_start",
        range_end: "range_end",
        selected: cn(
          "selected",
          "[&>button]:bg-primary-base [&>button]:text-static-white",
          "[&>button]:hover:bg-primary-base [&>button]:hover:text-static-white"
        ),
        range_middle:
          "range_middle [&>button]:!text-primary-base [&>button]:!bg-transparent",
        today: "today",
        outside:
          "outside [&>button]:!text-text-disabled-300 [&.selected>button]:!text-static-white",
        disabled: "disabled [&>button]:!text-text-disabled-300",
        hidden: "invisible",
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation }) =>
          orientation === "left" ? (
            <RiArrowLeftSLine className="size-5" />
          ) : (
            <RiArrowRightSLine className="size-5" />
          ),
      }}
      {...rest}
    />
  );
}

export { Calendar };
