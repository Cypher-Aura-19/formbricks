import { ChevronDownIcon } from "lucide-react";
import { Fragment } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/modules/ui/components/dropdown-menu";
import { Label } from "@/modules/ui/components/label";

type DropdownSelectorItem = { id: string; name?: string };

interface DropdownSelectorBaseProps<T extends DropdownSelectorItem> {
  label?: string;
  selectedItem: T | null | undefined;
  setSelectedItem: (item: T) => void;
  disabled: boolean;
  placeholder?: string;
  refetch?: () => void;
  sortItems?: boolean;
}

interface DropdownSelectorItemsProps<T extends DropdownSelectorItem> extends DropdownSelectorBaseProps<T> {
  items: T[];
  groups?: never;
}

interface DropdownSelectorGroupsProps<T extends DropdownSelectorItem> extends DropdownSelectorBaseProps<T> {
  items?: never;
  groups: T[][];
}

type DropdownSelectorProps<T extends DropdownSelectorItem> = Readonly<
  DropdownSelectorItemsProps<T> | DropdownSelectorGroupsProps<T>
>;

export const DropdownSelector = <T extends DropdownSelectorItem>({
  label,
  items,
  groups,
  selectedItem,
  setSelectedItem,
  disabled,
  placeholder,
  sortItems = true,
}: DropdownSelectorProps<T>) => {
  const renderItems = (itemList: readonly T[]) => {
    const orderedItems = sortItems
      ? [...itemList].sort((a, b) => (a.name ?? "").localeCompare(b.name ?? ""))
      : itemList;

    return orderedItems.map((item) => (
      <DropdownMenuItem
        key={item.id}
        className="flex cursor-pointer items-center p-3 hover:bg-slate-100 hover:outline-hidden data-disabled:cursor-default data-disabled:opacity-50"
        onSelect={() => setSelectedItem(item)}>
        {item.name}
      </DropdownMenuItem>
    ));
  };

  return (
    <div className="col-span-1">
      {label && <Label htmlFor={label}>{label}</Label>}
      <div className="mt-1 flex items-center gap-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              disabled={disabled ? disabled : false}
              type="button"
              className="flex h-10 w-full rounded-md border border-slate-300 bg-transparent px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-500 dark:text-slate-300">
              <span className="flex w-4/5 flex-1">
                <span className="w-full truncate text-left">
                  {selectedItem ? selectedItem.name || placeholder || label : `${placeholder || label}`}
                </span>
              </span>
              <span className="flex h-full items-center border-l pl-3">
                <ChevronDownIcon className="size-4 text-slate-500" />
              </span>
            </button>
          </DropdownMenuTrigger>

          {!disabled && (
            <DropdownMenuPortal>
              <DropdownMenuContent
                className="z-50 max-h-64 max-w-96 min-w-[220px] overflow-auto rounded-md bg-white text-sm text-slate-800 shadow-md"
                align="start">
                {groups
                  ? groups
                      .filter((group) => group.length > 0)
                      .map((group, groupIdx) => (
                        <Fragment key={groupIdx}>
                          {groupIdx > 0 && <DropdownMenuSeparator />}
                          {renderItems(group)}
                        </Fragment>
                      ))
                  : renderItems(items ?? [])}
              </DropdownMenuContent>
            </DropdownMenuPortal>
          )}
        </DropdownMenu>
      </div>
    </div>
  );
};
