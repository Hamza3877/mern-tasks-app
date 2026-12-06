type Props = {
  page: number;
  pages: number;
  total: number;
  onChange: (page: number) => void;
};

export default function Pagination({ page, pages, total, onChange }: Props) {
  return (
    <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
      <span>
        {total} task{total === 1 ? "" : "s"} · Page {page} of {pages}
      </span>
      <div className="flex gap-2">
        <button
          disabled={page <= 1}
          onClick={() => onChange(page - 1)}
          className="rounded border border-gray-300 px-3 py-1 hover:bg-gray-50 disabled:opacity-40"
        >
          Previous
        </button>
        <button
          disabled={page >= pages}
          onClick={() => onChange(page + 1)}
          className="rounded border border-gray-300 px-3 py-1 hover:bg-gray-50 disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  );
}