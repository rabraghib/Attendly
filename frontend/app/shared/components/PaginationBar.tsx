import type { PaginationMetadata } from '~/core/models';
import IconButton from './IconButton';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';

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

      <IconButton
        disabled={!metadata.previous}
        onClick={() => {
          metadata.previous && onPageChange && onPageChange(metadata.previous);
        }}
      >
        <ChevronLeftIcon className="size-8" />
      </IconButton>
      <IconButton
        disabled={!metadata.next}
        onClick={() => {
          metadata.next && onPageChange && onPageChange(metadata.next);
        }}
      >
        <ChevronRightIcon className="size-8" />
      </IconButton>
    </div>
  );
}
