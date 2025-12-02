import { Button } from "./components/ui/button";
import { Checkbox } from "./components/ui/checkbox";
import { cn } from "./utils";

interface SelectableListItem {
  id: number;
  label: string;
}

interface SelectableListProps {
  title: string;
  items: SelectableListItem[];
  selectedIds: (number | string)[];
  onSelectionChange: (selectedIds: (number | string)[]) => void;
  className?: string;
  height?: string;
  emptyMessage?: string;
  emptyButtonText?: string;
  onClickItem?: (id: number) => void;
}

const SelectableList = ({
  title,
  items,
  selectedIds,
  onSelectionChange,
  className,
  emptyMessage,
  emptyButtonText,
  height = "370px",
  onClickItem,
}: SelectableListProps) => {

  const handleToggle = (id: number | string) => {
    const idNumber = Number(id);
    const isSelected = selectedIds.some((selectedId) => Number(selectedId) === idNumber);
    if (isSelected) {
      onSelectionChange(selectedIds.filter((selectedId) => Number(selectedId) !== idNumber));
    } else {
      onSelectionChange([...selectedIds, idNumber]);
    }
  };

  return (
    <div className={cn("flex flex-col", className)}>
      <h3 className="mb-4 text-xs font-medium ">{title}</h3>
      <div className="w-full overflow-y-auto rounded-xl border bg-white" style={{ height }}>
        <div className="flex flex-col">
          {!items.length ? (
            <div className="flex justify-between items-center gap-3 px-4 py-3">
              <span className="text-sm font-medium text-muted-foreground">{emptyMessage}</span>
              <Button variant="link">
                {emptyButtonText}
              </Button>
            </div>
          ) : (
            items.map((item, index) => {
              const isSelected = selectedIds.some(
                (selectedId) => Number(selectedId) === Number(item.id)
              );
              return (
                <div
                  key={item.id}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3",
                    index !== items.length - 1 && "border-b"
                  )}
                >
                  <Checkbox
                    checked={isSelected}
                    onCheckedChange={() => handleToggle(item.id)}
                    className="size-4 shrink-0"
                  />
                  <button
                    type="button"
                    onClick={() => onClickItem?.(item.id)}
                    className="text-left text-sm font-medium text-destructive underline hover:text-destructive/80"
                  >
                    {item.label}
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export { SelectableList };
