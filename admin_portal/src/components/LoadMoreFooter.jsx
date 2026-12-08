import React from 'react';

/** "Showing X of Y" with a Load more button, for server-paginated candidate lists. */
export default function LoadMoreFooter({ pagination }) {
  if (!pagination) return null;
  const { loadedCount, totalCount, hasMore, loadingMore, onLoadMore } = pagination;
  if (!hasMore && totalCount <= loadedCount) {
    if (totalCount === 0) return null;
    return (
      <p className="py-3 text-center text-xs font-medium text-slate-400">
        Showing all {totalCount} candidates
      </p>
    );
  }
  return (
    <div className="flex items-center justify-center gap-3 py-3 text-xs font-medium text-slate-500">
      <span>Showing {loadedCount} of {totalCount} candidates</span>
      {hasMore && (
        <button
          type="button"
          onClick={onLoadMore}
          disabled={loadingMore}
          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loadingMore ? 'Loading…' : 'Load more'}
        </button>
      )}
    </div>
  );
}
