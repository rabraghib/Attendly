import type { PaginationMetadata } from '~/core/models';
import { ChevronLeftIcon } from '../icons/ChevronLeftIcon';
import { ChevronRightIcon } from '../icons/ChevronRightIcon';

type PaginationBarProps = {
  metadata: PaginationMetadata;
  onPageChange?: (pageLink: string) => void;
};

export default function PaginationBar({
  metadata,
  onPageChange,
}: PaginationBarProps) {
  return (
    <div className="flex items-center justify-center text-lg space-x-4">
      <span className="text-sm">
        {metadata.range.join(' - ')} of {metadata.count}
      </span>

      <PaginatedButton
        disabled={!metadata.previous}
        onClick={() => {
          metadata.previous && onPageChange && onPageChange(metadata.previous);
        }}
      >
        <div className="block w-full">
          <ChevronLeftIcon />
        </div>
      </PaginatedButton>
      <PaginatedButton
        disabled={!metadata.next}
        onClick={() => {
          metadata.next && onPageChange && onPageChange(metadata.next);
        }}
      >
        <div className="block w-full">
          <ChevronRightIcon />
        </div>
      </PaginatedButton>
    </div>
  );
}

function PaginatedButton({
  disabled = false,
  onClick,
  children,
}: {
  disabled?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="p-2 rounded-full hover:bg-black/10 size-10 cursor-pointer flex items-center justify-center disabled:text-slate-400 disabled:hover:bg-white"
    >
      {children}
    </button>
  );
}
