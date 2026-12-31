"use client";

import { Fragment, useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";

const DEFAULT_COLUMNS = [[0, 2], [768, 3], [1280, 4]];

const onResize = (notify) => {
  window.addEventListener("resize", notify);
  return () => window.removeEventListener("resize", notify);
};

function useColumnCount(columns) {
  const read = useCallback(() => [...columns].reverse().find(([min]) => window.innerWidth >= min)?.[1] ?? columns[0][1], [columns]);
  // The server cannot know the screen width, so it renders the widest layout
  return useSyncExternalStore(onResize, read, () => columns[columns.length - 1][1]);
}

/**
 * Pinterest-style columns. Each photo goes to the bottom of the shortest column,
 * so loading more only adds photos below: the ones already shown never move.
 *
 * With `pageSize`, more photos load as the visitor nears the bottom.
 * Give it a new `key` when `items` becomes a different list (e.g. another album).
 */
export default function PhotoColumns({
  items,
  renderItem,
  pageSize,
  columns = DEFAULT_COLUMNS,
}) {
  const count = useColumnCount(columns);
  const [shown, setShown] = useState(pageSize ?? 0);
  const bottom = useRef(null);
  const hasMore = Boolean(pageSize) && shown < items.length;

  const groups = useMemo(() => {
    const cols = Array.from({ length: count }, () => ({ height: 0, tiles: [] }));
    (pageSize ? items.slice(0, shown) : items).forEach((item, index) => {
      const shortest = cols.reduce((a, b) => (b.height < a.height ? b : a));
      shortest.tiles.push({ item, index });
      shortest.height += item.w && item.h ? item.h / item.w : 0.75;
    });
    return cols.map((c) => c.tiles);
  }, [items, shown, pageSize, count]);

  useEffect(() => {
    if (!hasMore || !pageSize || !bottom.current) return;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setShown((n) => n + pageSize), { rootMargin: "300px 0px" });
    observer.observe(bottom.current);
    return () => observer.disconnect();
  }, [hasMore, pageSize, shown]);

  return (
    <>
      <div className="flex items-start gap-3 sm:gap-4">
        {groups.map((tiles, c) => (
          <div key={c} className="flex min-w-0 flex-1 flex-col gap-3 sm:gap-4">
            {tiles.map(({ item, index }) => <Fragment key={index}>{renderItem(item, index)}</Fragment>)}
          </div>
        ))}
      </div>
      {hasMore && (
        <div ref={bottom} role="status" className="flex justify-center py-10">
          <span className="h-9 w-9 animate-spin rounded-full border-4 border-ink/10 border-t-saffron" />
          <span className="sr-only">Loading more photos</span>
        </div>
      )}
    </>
  );
}
